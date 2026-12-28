import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import ChanLoi from './components/ChanLoi';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';
import Header from './components/Header';
import ScrollToTop from './components/ScrollToTop';
import ArticlePage from './pages/ArticlePage';
import ContactPage from './pages/ContactPage';
import DownloadsPage from './pages/DownloadsPage';
import Home from './pages/Home';
import LibraryPage from './pages/LibraryPage';
import NotFound from './pages/NotFound';
import ServicePage from './pages/ServicePage';
import ServicesPage from './pages/ServicesPage';
import { dangMo } from './lib/dangMo';
import { useGoi } from './ngon-ngu/dung';

// Công cụ nặng (xử lý PDF, quản lý) chỉ tải khi mở đúng trang.
const Admin = lazy(() => dangMo(import('./pages/Admin')));
const PdfTools = lazy(() => dangMo(import('./pages/PdfTools')));
const TaiTaiLieu = lazy(() => dangMo(import('./pages/TaiTaiLieu')));

/* Địa chỉ viết theo bản tiếng Việt, duong() đổi sang /en/… khi đang ở bản tiếng Anh (xem ngon-ngu/goi.js). */
const App = () => {
  const { ma, chu, duong, DICH_VU, THU_VIEN } = useGoi();
  return (
    <>
      <a className="skip-link" href="#noi-dung">{chu.chung.boQua}</a>
      <ScrollToTop />
      <Header />
      <main id="noi-dung">
        <ChanLoi>
          <Suspense fallback={<p className="page-wait" role="status">{chu.chung.dangMo}</p>}>
            <Routes>
              <Route path={duong('/')} element={<Home />} />
              <Route path={duong('/dich-vu')} element={<ServicesPage />} />
              {DICH_VU.map((page) => <Route key={page.slug} path={duong(`/${page.slug}`)} element={<ServicePage key={page.slug} page={page} />} />)}
              {Object.entries(THU_VIEN).map(([id, page]) => <Route key={id} path={duong(page.to)} element={<LibraryPage key={id} id={id} />} />)}
              <Route path={duong('/lien-he')} element={<ContactPage />} />
              <Route path={duong('/download')} element={<DownloadsPage />} />
              {ma === 'vi' && (
                <>
                  <Route path="/bai-viet" element={<Navigate to="/kien-thuc" replace />} />
                  <Route path="/pdf-tools" element={<PdfTools />} />
                  <Route path="/tai-tai-lieu" element={<TaiTaiLieu />} />
                  <Route path="/admin" element={<Admin />} />
                </>
              )}
              <Route path={ma === 'en' ? '/en/:bai' : '/:bai'} element={<ArticlePage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ChanLoi>
      </main>
      <Footer />
      <Chatbot />
    </>
  );
};

export default App;
