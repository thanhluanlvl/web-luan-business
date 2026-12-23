import { shopPosts } from '../data/shopPosts';
import PrinterArticleCard from '../components/PrinterArticleCard';
import useSeoMeta from '../lib/useSeoMeta';
import PageHero from '../components/PageHero';
import './Home.css';
import './Pages.css';

const ShopPosts = () => {
  useSeoMeta({
    title: 'Bài viết: in bạt, hồ sơ năng lực, tự động hóa doanh nghiệp | An Dương, Hải Phòng',
    description: 'Công trình bạt, decal tiệm vừa thi công, mẫu hồ sơ năng lực và giải pháp tự động hóa cho doanh nghiệp tại An Dương, Hải Phòng. Gọi, Zalo 0966.228.133.',
    url: 'https://suamayinanduong.com/bai-viet',
  });

  return (
    <div className="inner-page">
      <PageHero
        eyebrow="Mới từ tiệm"
        title="Bài viết"
        lead="Công trình vừa làm, mẫu hồ sơ năng lực và giải pháp tự động hóa cho doanh nghiệp."
        image="/article_banner_printing.png"
        crumb="Bài viết"
      />
      <section className="section knowledge-section">
        <div className="container">
          <div className="knowledge-grid">
            {shopPosts.map((a) => <PrinterArticleCard article={a} key={a.slug} />)}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ShopPosts;
