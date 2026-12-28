import Lien from './Lien';
import Photo from './Photo';
import RichText from './RichText';
import './ArticleList.css';

/*
 * Danh sách bài viết dạng dòng: ảnh nhỏ, tên bài, một câu tóm tắt.
 * kieu: 'gon' chỉ có tên bài; 'hai-cot' là ảnh kèm tên bài, xếp hai cột.
 */
const ArticleList = ({ articles, kieu = '', headingLevel: Heading = 'h3' }) => (
  <ul className={`article-list${kieu ? ` is-${kieu}` : ''}`}>
    {articles.map((article) => (
      <li key={article.slug}>
        <article>
          {kieu !== 'gon' && (
            <Lien to={`/${article.slug}`} className="article-list-photo" tabIndex={-1} aria-hidden="true">
              <Photo src={article.image} alt="" position={article.imagePosition} sizes="(max-width: 640px) 34vw, 240px" />
            </Lien>
          )}
          <div>
            <Heading><Lien to={`/${article.slug}`}><RichText text={article.title} /></Lien></Heading>
            {!kieu && <p><RichText text={article.excerpt} /></p>}
            {kieu !== 'hai-cot' && <small>{article.category}</small>}
          </div>
        </article>
      </li>
    ))}
  </ul>
);

export default ArticleList;
