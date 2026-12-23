import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { printerArticles } from '../data/printerArticles';
import { advertisingArticles } from '../data/advertisingArticles';
import { shopPosts } from '../data/shopPosts';
import PrinterArticleCard from '../components/PrinterArticleCard';
import useSeoMeta from '../lib/useSeoMeta';
import PageHero from '../components/PageHero';
import './Home.css';
import './Pages.css';

const KnowledgePage = () => {
  useSeoMeta({
    title: 'Kiến thức máy in, in ấn và biển hiệu | Nguyễn Thành Luân An Dương',
    description: 'Hướng dẫn xử lý lỗi máy in, đổ mực, chọn vật liệu in bạt, decal và thi công biển hiệu — viết dễ hiểu cho văn phòng, cửa hàng quanh An Dương.',
    url: 'https://suamayinanduong.com/kien-thuc',
  });

  return (
    <div className="inner-page">
      <PageHero
        eyebrow="Chia sẻ từ thực tế"
        title="Kiến thức hữu ích"
        lead="Nhận biết lỗi máy in, xử lý bước đầu an toàn, chọn vật liệu in và làm biển hiệu bền đẹp — viết từ những việc tiệm làm hằng ngày."
        image="/article_printer_paper_jam.png"
        crumb="Kiến thức"
      />

      <section className="section knowledge-section">
        <div className="container">
          <div className="knowledge-heading">
            <div>
              <span className="eyebrow">Mới từ tiệm</span>
              <h2>Công trình, hồ sơ năng lực, tự động hóa</h2>
              <p>Việc tiệm vừa làm và những giải pháp giúp doanh nghiệp đỡ tốn người, đỡ sót việc.</p>
            </div>
            <Link className="knowledge-all-link" to="/bai-viet">
              Xem tất cả <ArrowRight size={18} />
            </Link>
          </div>
          <div className="knowledge-grid">
            {shopPosts.slice(0, 3).map((a) => <PrinterArticleCard article={a} key={a.slug} />)}
          </div>
        </div>
      </section>

      <section className="section knowledge-section">
        <div className="container">
          <div className="knowledge-heading">
            <div>
              <span className="eyebrow">Máy in & photocopy</span>
              <h2>Đổ mực, sửa chữa, xử lý sự cố</h2>
              <p>Dấu hiệu hết mực, kẹt giấy, bản in mờ sọc — nguyên nhân, cách kiểm tra và khi nào cần gọi kỹ thuật.</p>
            </div>
            <Link className="knowledge-all-link" to="/kien-thuc-may-in-an-duong">
              Xem chuyên mục <ArrowRight size={18} />
            </Link>
          </div>
          <div className="knowledge-grid">
            {printerArticles.map((a) => <PrinterArticleCard article={a} key={a.slug} />)}
          </div>
        </div>
      </section>

      <section className="section advertising-knowledge-section">
        <div className="container">
          <div className="knowledge-heading">
            <div>
              <span className="eyebrow">In ấn & biển hiệu</span>
              <h2>In bạt, decal, thi công biển quảng cáo</h2>
              <p>Chọn vật liệu, chuẩn bị file, tối ưu chi phí và làm mặt tiền cửa hàng rõ đẹp, chắc chắn.</p>
            </div>
            <Link className="knowledge-all-link" to="/kien-thuc-in-an-quang-cao-an-duong">
              Xem {advertisingArticles.length} bài <ArrowRight size={18} />
            </Link>
          </div>
          <div className="knowledge-grid">
            {advertisingArticles.map((a) => <PrinterArticleCard article={a} key={a.slug} />)}
          </div>
        </div>
      </section>
    </div>
  );
};

export default KnowledgePage;
