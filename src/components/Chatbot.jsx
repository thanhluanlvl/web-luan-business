import { useState, useRef, useEffect, useCallback } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import './Chatbot.css';

// Khung chat web: tin khách vào bảng ChatHist.web_chat_tin (qua /api/chat → n8n), trợ lý Linh đọc và trả lời,
// khung chat hỏi tin mới vài giây một lần. Mỗi khách một mã phiên lưu trong trình duyệt để quay lại vẫn thấy lịch sử.
const SESSION_KEY = 'luan-chat-session-id';
const HOI_KHI_MO_MS = 3000;       // đang mở khung chat
const HOI_KHI_DONG_MS = 10000;    // đã đóng nhưng còn chờ Linh trả lời
const HOI_KHI_RANH_MS = 15000;    // đang mở nhưng lâu không có gì mới
const NHAC_GAP_SAU_MS = 120000;   // chờ quá chừng này chưa có trả lời → nhắc số điện thoại (một lần)
const PHONE = '0966.228.133';
const LOI_CHAO = 'Dạ em là Linh, trợ lý của anh Luân (296 Đặng Cương, An Dương). Anh/chị cần sửa máy tính, máy in, đổ mực, in bạt, biển bảng… cứ nhắn em ạ.';

const createSessionId = () => {
  const random = window.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  return `web-${random}`;
};

const getSessionId = () => {
  try {
    let id = localStorage.getItem(SESSION_KEY);
    if (!id || !/^web-[A-Za-z0-9-]{8,80}$/.test(id)) {
      id = createSessionId();
      localStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return null;
  }
};

// Vercel: api/chat.js chuyển tiếp tới n8n. Chạy thử trên máy (vite): proxy trong vite.config.js — KHÔNG gọi localhost:3001,
// vì trên máy tiệm cổng 3001 là ZaloService (cũng có /api/chat).
const apiUrl = () => '/api/chat';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ id: 'chao', text: LOI_CHAO, sender: 'bot' }]);
  const [input, setInput] = useState('');
  const [waiting, setWaiting] = useState(false);   // khách đã nhắn, Linh chưa trả lời
  const [unread, setUnread] = useState(0);
  const messagesEndRef = useRef(null);
  const sessionIdRef = useRef(null);
  const lastIdRef = useRef(0);          // id tin lớn nhất đã thấy trong bảng
  const seenRef = useRef(new Set());
  const lastActivityRef = useRef(0);
  const waitSinceRef = useRef(0);
  const nhacGapRef = useRef(false);
  const loadedRef = useRef(false);
  const isOpenRef = useRef(false);
  const busyRef = useRef(false);

  const sid = () => {
    if (!sessionIdRef.current) sessionIdRef.current = getSessionId() || createSessionId();
    return sessionIdRef.current;
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, waiting]);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  const moKhung = () => {
    setUnread(0);
    lastActivityRef.current = Date.now();
    setIsOpen(true);
  };

  // Nhận danh sách tin từ máy chủ → thêm tin chưa có; tin của Linh thì hết chờ
  const nhanTin = useCallback((tin) => {
    if (!Array.isArray(tin) || !tin.length) return;
    const moi = [];
    let coLinh = false;
    let linhSauCung = 0;
    let khachSauCung = 0;
    for (const t of tin) {
      const id = Number(t.id) || 0;
      if (id > lastIdRef.current) lastIdRef.current = id;
      if (t.chieu === 'linh') linhSauCung = Math.max(linhSauCung, id);
      else khachSauCung = Math.max(khachSauCung, id);
      if (seenRef.current.has(id)) continue;
      seenRef.current.add(id);
      moi.push({ id: `s${id}`, text: t.noi_dung, sender: t.chieu === 'linh' ? 'bot' : 'user', gio: t.gio });
      if (t.chieu === 'linh') coLinh = true;
    }
    if (moi.length) {
      setMessages(prev => [...prev, ...moi]);
      lastActivityRef.current = Date.now();
    }
    if (coLinh && linhSauCung > khachSauCung) {
      setWaiting(false);
      waitSinceRef.current = 0;
      nhacGapRef.current = false;
      if (!isOpenRef.current) setUnread(u => u + moi.filter(m => m.sender === 'bot').length);
    }
  }, []);

  const goi = useCallback(async (body) => {
    const response = await fetch(apiUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: sid(), sau: lastIdRef.current, trang: window.location.pathname, ...body })
    });
    const data = await response.json();
    if (data.error) throw new Error(data.message || 'lỗi máy chủ');
    return data;
  }, []);

  const hoiTinMoi = useCallback(async () => {
    if (busyRef.current) return;
    busyRef.current = true;
    try {
      const data = await goi({ action: 'nhan' });
      nhanTin(data.tin);
    } catch (e) {
      console.warn('Chat: chưa lấy được tin mới', e);
    } finally {
      busyRef.current = false;
    }
  }, [goi, nhanTin]);

  // Lần đầu mở khung chat: tải lại lịch sử của phiên (khách quay lại trang)
  useEffect(() => {
    if (!isOpen || loadedRef.current) return;
    loadedRef.current = true;
    (async () => {
      try {
        const data = await goi({ action: 'nhan', sau: 0 });
        const tin = Array.isArray(data.tin) ? data.tin : [];
        nhanTin(tin);
        if (tin.length && tin[tin.length - 1].chieu === 'khach') {
          setWaiting(true);
          waitSinceRef.current = Date.now();
        }
      } catch (e) {
        console.warn('Chat: chưa tải được lịch sử', e);
      }
    })();
  }, [isOpen, goi, nhanTin]);

  // Hỏi tin mới: nhanh khi đang mở, chậm khi đã đóng mà còn chờ trả lời
  useEffect(() => {
    if (!isOpen && !waiting) return undefined;
    let timer;
    const vong = async () => {
      if (document.visibilityState === 'visible' || waiting) await hoiTinMoi();
      if (waiting && waitSinceRef.current && !nhacGapRef.current && Date.now() - waitSinceRef.current > NHAC_GAP_SAU_MS) {
        nhacGapRef.current = true;
        setMessages(prev => [...prev, {
          id: `gap-${Date.now()}`, sender: 'bot',
          text: `Dạ em vẫn đang xem ạ. Nếu gấp anh/chị gọi hoặc Zalo ${PHONE} giúp em nhé.`
        }]);
      }
      const ranh = !waiting && Date.now() - lastActivityRef.current > 10 * 60 * 1000;
      timer = setTimeout(vong, !isOpen ? HOI_KHI_DONG_MS : ranh ? HOI_KHI_RANH_MS : HOI_KHI_MO_MS);
    };
    timer = setTimeout(vong, isOpen ? HOI_KHI_MO_MS : HOI_KHI_DONG_MS);
    return () => clearTimeout(timer);
  }, [isOpen, waiting, hoiTinMoi]);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    const tam = { id: `tam-${Date.now()}`, text, sender: 'user' };
    setMessages(prev => [...prev, tam]);
    setInput('');
    setWaiting(true);
    waitSinceRef.current = Date.now();
    nhacGapRef.current = false;
    lastActivityRef.current = Date.now();
    try {
      const data = await goi({ action: 'gui', message: text });
      if (data.moi_id) seenRef.current.add(Number(data.moi_id));
      nhanTin(data.tin);
      if (data.bi_chan) {
        setMessages(prev => [...prev, { id: `chan-${Date.now()}`, sender: 'bot',
          text: `Dạ anh/chị nhắn hơi nhanh, đợi em trả lời chút ạ. Gấp thì gọi/Zalo ${PHONE} giúp em nhé.` }]);
      }
    } catch (error) {
      console.error('Chat: lỗi gửi tin', error);
      setWaiting(false);
      setMessages(prev => [...prev, { id: `loi-${Date.now()}`, sender: 'bot',
        text: `Dạ tin chưa gửi được (mạng chập chờn). Anh/chị thử gửi lại, hoặc gọi/Zalo ${PHONE} giúp em nhé.` }]);
    }
  };

  return (
    <div className="chatbot-container">
      <button
        className={`chatbot-toggle ${isOpen ? 'hidden' : ''}`}
        onClick={moKhung}
        aria-label="Nhắn tin cho Linh"
      >
        <MessageSquare size={26} />
        {unread > 0 && <span className="chatbot-unread">{unread}</span>}
      </button>

      <div className={`chatbot-window ${isOpen ? 'open' : ''}`}>
        <div className="chatbot-header">
          <div className="chatbot-title">
            <Bot size={22} className="tech-icon" />
            <span>Linh — trợ lý tiệm anh Luân</span>
          </div>
          <button className="chatbot-close" onClick={() => setIsOpen(false)} aria-label="Đóng">
            <X size={20} />
          </button>
        </div>

        <div className="chatbot-messages">
          {messages.map(msg => (
            <div key={msg.id} className={`chat-bubble-wrapper ${msg.sender}`}>
              <div className="chat-avatar">
                {msg.sender === 'bot' ? <Bot size={16} /> : <User size={16} />}
              </div>
              <div className={`chat-bubble ${msg.sender}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {waiting && (
            <div className="chat-bubble-wrapper bot">
              <div className="chat-avatar"><Bot size={16} /></div>
              <div className="chat-bubble bot typing">
                <span>.</span><span>.</span><span>.</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="chatbot-input-area" onSubmit={handleSend}>
          <input
            type="text"
            placeholder="Nhắn cho Linh..."
            value={input}
            maxLength={1500}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" disabled={!input.trim()} aria-label="Gửi">
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;
