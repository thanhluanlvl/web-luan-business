import { useState } from 'react';
import { Lightbox } from './PhotoWall';
import Photo from './Photo';
import { dinhSo } from '../lib/text';
import { useGoi } from '../ngon-ngu/dung';
import './Collection.css';

const CHIA_COT = { 4: ' is-four', 11: ' is-sau' }; // số mẫu trong nhóm -> cách chia cột cho đủ hàng

/* Bộ sưu tập mẫu chia nhóm: bấm tên nhóm để đổi, bấm ảnh để xem lớn. */
const Collection = ({ groups }) => {
  const { anh } = useGoi().chu;
  const [active, setActive] = useState(groups[0].id);
  const [open, setOpen] = useState(null); // { group, index }
  const photos = open ? groups.find((g) => g.id === open.group).images : [];

  return (
    <>
      <div className="collection-tabs" role="group" aria-label={anh.nhomMau}>
        {groups.map((group) => (
          <button key={group.id} type="button" aria-pressed={group.id === active} onClick={() => setActive(group.id)}>
            {group.title} <span>{group.images.length}</span>
          </button>
        ))}
      </div>
      {groups.map((group) => (
        <div key={group.id} id={group.id} hidden={group.id !== active}>
          <p className="collection-note">{dinhSo(group.description)}</p>
          <ul className={`collection-grid${CHIA_COT[group.images.length] || ''}`} style={{ '--ti-le': group.ratio || '1' }}>
            {group.images.map((image, index) => (
              <li key={image.src}>
                <button type="button" onClick={() => setOpen({ group: group.id, index })} aria-label={anh.xemLon(image.alt)}>
                  <Photo src={image.thumb || image.src} alt={image.alt} sizes="(max-width: 700px) 45vw, 290px" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {open && (
        <Lightbox
          photos={photos}
          index={open.index}
          onClose={() => setOpen(null)}
          onMove={(delta) => setOpen((o) => ({ ...o, index: (o.index + delta + photos.length) % photos.length }))}
        />
      )}
    </>
  );
};

export default Collection;
