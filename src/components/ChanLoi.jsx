/*
 * Chặn cảnh trang trắng khi bấm sang trang khác mà không tải được tệp: rớt mạng,
 * hoặc web vừa lên bản mới nên tệp của bản cũ không còn trên máy chủ.
 * Hỏi máy chủ trước: thông thì tự tải lại nguyên trang một lần. Không thông thì ở lại, báo cho khách, có nút tải lại và số điện thoại.
 */
import { Component } from 'react';
import { useLocation } from 'react-router-dom';
import { PHONE_DISPLAY, PHONE_TEL } from '../lib/contact';
import { useGoi } from '../ngon-ngu/dung';

const KHOA = 'lan-tai-lai';
const CHO = 30000; // vừa tải lại chưa tới 30 giây mà vẫn hỏng thì thôi, để khách tự bấm

function duocTaiLai() {
  if (navigator.onLine === false) return false;
  try {
    if (Date.now() - Number(sessionStorage.getItem(KHOA) || 0) < CHO) return false;
    sessionStorage.setItem(KHOA, String(Date.now()));
    return true;
  } catch {
    return false;
  }
}

class Khung extends Component {
  state = { hong: false, dangTaiLai: false };

  static getDerivedStateFromError() {
    return { hong: true };
  }

  componentDidCatch() {
    if (!duocTaiLai()) return;
    const { duong } = this.props;
    this.setState({ dangTaiLai: true });
    // Sóng yếu mà tải lại ngay thì khách rơi vào trang lỗi của trình duyệt, mất cả web lẫn số điện thoại
    fetch(window.location.href, { method: 'HEAD', cache: 'no-store', signal: AbortSignal.timeout?.(6000) })
      .then((tra) => {
        if (!tra.ok) throw new Error(String(tra.status));
        if (this.props.duong === duong) window.location.reload();
      })
      .catch(() => this.setState({ dangTaiLai: false }));
  }

  componentDidUpdate(truoc) {
    if (this.state.hong && truoc.duong !== this.props.duong) this.setState({ hong: false, dangTaiLai: false });
  }

  render() {
    if (!this.state.hong) return this.props.children;
    const { chung, loiTrang } = this.props.chu;
    if (this.state.dangTaiLai) return <p className="page-wait" role="status">{chung.dangMo}</p>;
    return (
      <section className="section page-hong" role="alert">
        <div className="container">
          <h1>{loiTrang.tieuDe}</h1>
          <p>{loiTrang.loi}<a className="text-link" href={PHONE_TEL}>{PHONE_DISPLAY}</a>.</p>
          <button type="button" className="btn-primary" onClick={() => window.location.reload()}>{loiTrang.taiLai}</button>
        </div>
      </section>
    );
  }
}

const ChanLoi = ({ children }) => <Khung duong={useLocation().pathname} chu={useGoi().chu}>{children}</Khung>;

export default ChanLoi;
