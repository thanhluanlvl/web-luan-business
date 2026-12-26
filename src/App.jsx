import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import KnowledgePage from './pages/KnowledgePage';
import DownloadsPage from './pages/DownloadsPage';
import ContactPage from './pages/ContactPage';
import './components/PageHero.css';
import Admin from './pages/Admin';
import PdfTools from './pages/PdfTools';
import TaiTaiLieu from './pages/TaiTaiLieu';
import PhotocopierRental from './pages/PhotocopierRental';
import PrinterKnowledge from './pages/PrinterKnowledge';
import PrinterArticle from './pages/PrinterArticle';
import AdvertisingKnowledge from './pages/AdvertisingKnowledge';
import SegmentLanding from './pages/SegmentLanding';
import { printerArticles } from './data/printerArticles';
import { advertisingArticles } from './data/advertisingArticles';
import { advertisingLanding, repairLanding } from './data/segmentLandings';
import { sportsLanding } from './data/sportsLanding';
import { profileLanding } from './data/profileLanding';
import { automationLanding } from './data/automationLanding';
import { printingLanding } from './data/printingLanding';
import { shopPosts } from './data/shopPosts';
import ShopPosts from './pages/ShopPosts';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import ScrollToTop from './components/ScrollToTop';

const advertisingArticleContext = {
  articles: advertisingArticles,
  collectionPath: '/kien-thuc-in-an-quang-cao-an-duong',
  collectionLabel: 'Kiến thức in ấn & biển hiệu',
  localTitle: 'Cần in ấn hoặc làm biển hiệu?',
  localDescription: 'Gửi kích thước, nội dung và ảnh mặt bằng qua Zalo để được gợi ý vật liệu, bố cục và phương án thi công phù hợp trước khi sản xuất.',
  relatedTitle: 'Bài viết in ấn và biển hiệu liên quan',
  pageClass: 'advertising-article-page',
};

const shopPostContext = {
  articles: shopPosts,
  collectionPath: '/bai-viet',
  collectionLabel: 'Bài viết của tiệm',
  localTitle: 'Cần làm việc tương tự?',
  localDescription: 'Gửi nội dung, kích thước hoặc tài liệu sẵn có qua Zalo để được tư vấn cách làm và báo chi phí trước.',
  relatedTitle: 'Bài viết khác của tiệm',
  pageClass: 'advertising-article-page',
};

// Mỗi lần đổi trang, nội dung hiện lên nhẹ nhàng (đổi key → chạy lại hiệu ứng).
const RouteFade = ({ children }) => {
  const { pathname } = useLocation();
  return <div className="route-fade" key={pathname}>{children}</div>;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <RouteFade>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dich-vu" element={<ServicesPage />} />
        <Route path="/kien-thuc" element={<KnowledgePage />} />
        <Route path="/download" element={<DownloadsPage />} />
        <Route path="/lien-he" element={<ContactPage />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/pdf-tools" element={<PdfTools />} />
        <Route path="/tai-tai-lieu" element={<TaiTaiLieu />} />
        <Route path="/cho-thue-may-photocopy-an-duong" element={<PhotocopierRental />} />
        <Route path={`/${repairLanding.slug}`} element={<SegmentLanding landing={repairLanding} />} />
        <Route path={`/${advertisingLanding.slug}`} element={<SegmentLanding landing={advertisingLanding} />} />
          <Route path={`/${sportsLanding.slug}`} element={<SegmentLanding landing={sportsLanding} />} />
          <Route path={`/${profileLanding.slug}`} element={<SegmentLanding landing={profileLanding} />} />
          <Route path={`/${automationLanding.slug}`} element={<SegmentLanding landing={automationLanding} />} />
          <Route path={`/${printingLanding.slug}`} element={<SegmentLanding landing={printingLanding} />} />
        <Route path="/kien-thuc-may-in-an-duong" element={<PrinterKnowledge />} />
        <Route path="/kien-thuc-in-an-quang-cao-an-duong" element={<AdvertisingKnowledge />} />
        <Route path="/bai-viet" element={<ShopPosts />} />
        {shopPosts.map((article) => (
          <Route key={article.slug} path={`/${article.slug}`} element={<PrinterArticle article={article} context={shopPostContext} />} />
        ))}
        {printerArticles.map((article) => (
          <Route key={article.slug} path={`/${article.slug}`} element={<PrinterArticle article={article} />} />
        ))}
        {advertisingArticles.map((article) => (
          <Route key={article.slug} path={`/${article.slug}`} element={<PrinterArticle article={article} context={advertisingArticleContext} />} />
        ))}
      </Routes>
      </RouteFade>
      <Footer />
      <Chatbot />
    </BrowserRouter>
  );
}

export default App;
