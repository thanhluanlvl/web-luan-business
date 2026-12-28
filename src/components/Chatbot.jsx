import { useState, useRef, useEffect, useCallback } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { useGoi } from '../ngon-ngu/dung';
import './Chatbot.css';

// Khung chat web: tin khách vào bảng ChatHist.web_chat_tin (qua /api/chat → n8n), trợ lý Linh đọc và trả lời,
// khung chat hỏi tin mới vài giây một lần. Mỗi khách một mã phiên lưu trong trình duyệt để quay lại vẫn thấy lịch sử.
const SESSION_KEY = 'luan-chat-session-id';
const HOI_KHI_MO_MS = 3000;       // đang mở khung chat
const HOI_KHI_DONG_MS = 10000;    // đã đóng nhưng còn chờ Linh trả lời
const HOI_KHI_RANH_MS = 15000;    // đang mở nhưng lâu không có gì mới
const NHAC_GAP_SAU_MS = 120000;   // chờ quá chừng này chưa có trả lời → nhắc số điện thoại (một lần)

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
  const { chat } = useGoi().chu;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ id: 'chao', text: chat.chao, sender: 'bot' }]);
  const [input, setInput] = useState('');
  const [waiting, setWaiting] = useState(false);   // khách đã nhắn, Linh chưa trả lời
  const [unread, setUnread] = useState(0);
  const vungTinRef = useRef(null);
  const khungRef = useRef(null);
  const oNhapRef = useRef(null);
  const nutMoRef = useRef(null);
  const daMoRef = useRef(false);
  const sessionIdRef = useRef(null);
  const lastIdRef = useRef(0);          // id tin lớn nhất đã thấy trong bảng
  const seenRef = useRef(new Set());
  const lastActivityRef = useRef(0);
  const waitSinceRef = useRef(0);
  const nhacGapRef = useRef(false);
  const loadedRef = useRef(false);
  const isOpenRef = useRef(false);
  const busyRef = useRef(false);
  const dangGuiRef = useRef([]);        // chữ của tin đang gửi dở: bong bóng đã hiện, máy chủ có trả về trước thì đừng thêm nữa

  const sid = () => {
    if (!sessionIdRef.current) sessionIdRef.current = getSessionId() || createSessionId();
    return sessionIdRef.current;
  };

  // Có tin mới thì cuộn xuống tin cuối
  useEffect(() => {
    const vung = vungTinRef.current;
    vung.scrollTo({ top: vung.scrollHeight, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [messages, waiting]);

  // Mở thì con trỏ vào ô nhập (điện thoại thì vào khung, để bàn phím không tự bật lên), đóng thì trả về nút mở
  useEffect(() => {
    isOpenRef.current = isOpen;
    if (isOpen) {
      daMoRef.current = true;
      (window.matchMedia('(pointer: fine)').matches ? oNhapRef : khungRef).current.focus({ preventScroll: true });
    } else if (daMoRef.current) nutMoRef.current.focus({ preventScroll: true });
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
      if (t.chieu !== 'linh' && dangGuiRef.current.includes(String(t.noi_dung).trim())) continue;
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
    if (busyRef.current || dangGuiRef.current.length) return;
    busyRef.current = true;
    try {
      const data = await goi({ action: 'nhan' });
      if (!dangGuiRef.current.length) nhanTin(data.tin);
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
          text: chat.chuaKip
        }]);
      }
      const ranh = !waiting && Date.now() - lastActivityRef.current > 10 * 60 * 1000;
      timer = setTimeout(vong, !isOpen ? HOI_KHI_DONG_MS : ranh ? HOI_KHI_RANH_MS : HOI_KHI_MO_MS);
    };
    timer = setTimeout(vong, isOpen ? HOI_KHI_MO_MS : HOI_KHI_DONG_MS);
    return () => clearTimeout(timer);
  }, [isOpen, waiting, hoiTinMoi, chat]);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    const tam = { id: `tam-${Date.now()}`, text, sender: 'user' };
    setMessages(prev => [...prev, tam]);
    setInput('');
    // Nút Gửi bị khóa ngay sau khi bấm: đưa con trỏ về ô nhập để phím Esc còn đóng được khung
    if (window.matchMedia('(pointer: fine)').matches) oNhapRef.current?.focus({ preventScroll: true });
    setWaiting(true);
    waitSinceRef.current = Date.now();
    nhacGapRef.current = false;
    lastActivityRef.current = Date.now();
    dangGuiRef.current.push(text);
    try {
      const data = await goi({ action: 'gui', message: text });
      if (data.moi_id) seenRef.current.add(Number(data.moi_id));
      nhanTin(data.tin);
      if (data.bi_chan) {
        setMessages(prev => [...prev, { id: `chan-${Date.now()}`, sender: 'bot',
          text: chat.doiChut }]);
      }
    } catch (error) {
      console.error('Chat: lỗi gửi tin', error);
      setWaiting(false);
      // Trả chữ về ô nhập cho khách khỏi gõ lại, bỏ bong bóng của tin chưa đi
      setInput(cu => cu || text);
      setMessages(prev => [...prev.filter(m => m.id !== tam.id && !String(m.id).startsWith('loi-')), { id: `loi-${Date.now()}`, sender: 'bot',
        text: chat.chuaGui }]);
    } finally {
      dangGuiRef.current.splice(dangGuiRef.current.indexOf(text), 1);
    }
  };

  return (
    <div className="chatbot-container">
      <button
        ref={nutMoRef}
        type="button"
        className={`chatbot-toggle ${isOpen ? 'hidden' : ''}`}
        onClick={moKhung}
        aria-label={unread > 0 ? chat.moCoTin(unread) : chat.mo}
        aria-expanded={isOpen}
      >
        <MessageSquare size={26} />
        {unread > 0 && <span className="chatbot-unread">{unread}</span>}
      </button>

      <div
        ref={khungRef}
        className={`chatbot-window ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-label={chat.hop}
        tabIndex={-1}
        onKeyDown={(e) => { if (e.key === 'Escape') setIsOpen(false); }}
      >
        <div className="chatbot-header">
          <div className="chatbot-title">
            <Bot size={22} className="tech-icon" />
            <span>{chat.ten}</span>
          </div>
          <button type="button" className="chatbot-close" onClick={() => setIsOpen(false)} aria-label={chat.dong}>
            <X size={20} />
          </button>
        </div>

        <div className="chatbot-messages" ref={vungTinRef} aria-live="polite">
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
              <div className="chat-bubble bot typing" aria-hidden="true"><span /><span /><span /></div>
            </div>
          )}
        </div>

        <form className="chatbot-input-area" onSubmit={handleSend}>
          <input
            ref={oNhapRef}
            type="text"
            aria-label={chat.noiDung}
            placeholder={chat.goY}
            value={input}
            maxLength={1500}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" disabled={!input.trim()} aria-label={chat.gui}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;
