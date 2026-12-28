import { useState } from 'react';
import { Check, Copy, Maximize2 } from 'lucide-react';
import Photo from './Photo';
import { Lightbox } from './PhotoWall';
import RichText from './RichText';
import { dinhSo, maMuc } from '../lib/text';
import { useGoi } from '../ngon-ngu/dung';

/*
 * Thân bài. Mỗi mục có thể gồm: paragraphs[], mau[] (tin nhắn mẫu, có nút chép), image{src,alt,caption},
 * steps[]{title,text} hoặc chuỗi, bullets[], table{head[],rows[][]}, after[] (đoạn viết sau danh sách, bảng),
 * note (điều cần tránh), sub[] (mục con).
 * Bản tiếng Anh: tin mẫu gửi cho người Việt thì giữ nguyên tiếng Việt, nghĩa tiếng Anh ghi ở mauNghia[] cùng thứ tự.
 */
export const Figure = ({ image, className = 'post-figure', sizes = '(max-width: 760px) 92vw, 720px', priority = false }) => {
  const { anh } = useGoi().chu;
  const [mo, setMo] = useState(false);
  return (
    <figure className={className}>
      <button type="button" className="xem-to" onClick={() => setMo(true)} aria-label={anh.xemTo(image.alt)}>
        <Photo src={image.src} alt={image.alt} position={image.position} sizes={sizes} priority={priority} />
        <span aria-hidden="true"><Maximize2 size={17} /></span>
      </button>
      {image.caption && <figcaption><RichText text={image.caption} /></figcaption>}
      {mo && <Lightbox photos={[image]} index={0} onClose={() => setMo(false)} phong />}
    </figure>
  );
};

/* Cách chép cũ, dùng khi web mở trong ứng dụng khác không cho gọi bộ nhớ tạm. */
const chepKieuCu = (text) => {
  const o = document.createElement('textarea');
  o.value = text;
  o.style.cssText = 'position:fixed;top:0;opacity:0';
  document.body.append(o);
  o.select();
  try { return document.execCommand('copy'); } catch { return false; } finally { o.remove(); }
};

/* Tin nhắn mẫu: người đọc bấm một cái là chép được cả tin. nghia: lời dịch để hiểu, không chép theo. */
export const MauTin = ({ text, nghia }) => {
  const { chepTin } = useGoi().chu;
  const [chep, setChep] = useState('cho');
  const bam = async () => {
    let duoc = true;
    try { await navigator.clipboard.writeText(text); } catch { duoc = chepKieuCu(text); }
    setChep(duoc ? 'xong' : 'hong');
    setTimeout(() => setChep('cho'), duoc ? 2500 : 6000);
  };
  return (
    <div className="mau-tin">
      <div lang={nghia ? 'vi' : undefined}>{text.split('\n').map((dong, i) => <p key={i}><RichText text={dong} /></p>)}</div>
      {nghia && <div className="mau-nghia">{nghia.split('\n').map((dong, i) => <p key={i}><RichText text={dong} /></p>)}</div>}
      <button type="button" onClick={bam} aria-live="polite">
        {chep === 'xong' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
        {chepTin[chep === 'cho' && nghia ? 'choViet' : chep]}
      </button>
    </div>
  );
};

/* Ô chỉ có vài chữ thì ở bảng rộng của trang dịch vụ luôn nằm trên một dòng. */
const ngan = (cell) => (cell.length <= 22 ? 'ngan' : undefined);

export const DataTable = ({ table }) => (
  <div className="table-wrap" tabIndex={0} role="region" aria-label={table.caption || table.head.join(', ')}>
    <table>
      <thead><tr>{table.head.map((cell) => <th key={cell} scope="col">{dinhSo(cell)}</th>)}</tr></thead>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row[0]}>
            {row.map((cell, index) => (index === 0
              ? <th key={index} scope="row" className={ngan(cell)}><RichText text={cell} /></th>
              : <td key={index} className={ngan(cell)} data-label={table.head[index]}><RichText text={cell} /></td>))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const Steps = ({ steps }) => (
  <ol className="steps">
    {steps.map((step) => {
      const { title, text } = typeof step === 'string' ? { text: step } : step;
      return (
        <li key={title || text}>
          {title && <strong>{title}</strong>}
          <span><RichText text={text} /></span>
        </li>
      );
    })}
  </ol>
);

const Block = ({ block }) => (
  <>
    {block.paragraphs?.map((paragraph) => <p key={paragraph}><RichText text={paragraph} /></p>)}
    {block.mau?.map((tin, i) => <MauTin key={tin} text={tin} nghia={block.mauNghia?.[i]} />)}
    {block.image && <Figure image={block.image} />}
    {block.steps && <Steps steps={block.steps} />}
    {block.bullets && <ul className="bullets">{block.bullets.map((item) => <li key={item}><RichText text={item} /></li>)}</ul>}
    {block.table && <DataTable table={block.table} />}
    {block.after?.map((paragraph) => <p key={paragraph}><RichText text={paragraph} /></p>)}
    {block.note && <p className="post-note"><RichText text={block.note} /></p>}
  </>
);

const ArticleBody = ({ sections }) => sections.map((section) => {
  const id = maMuc(section.heading);
  return (
    <section key={id} aria-labelledby={id}>
      <h2 id={id}><RichText text={section.heading} /></h2>
      <Block block={section} />
      {section.sub?.map((child) => (
        <div key={child.heading} className="post-sub">
          <h3><RichText text={child.heading} /></h3>
          <Block block={child} />
        </div>
      ))}
    </section>
  );
});

export default ArticleBody;
