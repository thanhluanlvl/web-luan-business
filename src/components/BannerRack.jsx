import Lien from './Lien';
import Photo from './Photo';
import './BannerRack.css';

/*
 * Giá treo phướn: mỗi lĩnh vực là một tấm bạt dọc treo trên thanh ray vàng, có khoen và thanh nẹp đáy
 * như phướn tiệm vẫn in. Lúc mở trang, từng tấm buông xuống một lần rồi đứng yên.
 */
const BannerRack = ({ items }) => (
  <ul className="rack" data-count={items.length}>
    {items.map((item, index) => (
      <li key={item.to} className="rack-slot" style={{ '--i': index }}>
        <Lien to={item.to} className="phuon">
          <picture>
            {item.imagePhone && <source media="(max-width: 640px)" srcSet={item.imagePhone} />}
            <Photo
              src={item.image}
              alt={item.alt}
              position={item.position}
              priority
              sizes="(max-width: 640px) 45vw, (max-width: 1180px) 23vw, 190px"
            />
          </picture>
          <span className="phuon-label">
            <span className="phuon-name">{item.title}</span>
            <span className="phuon-place">{item.place}</span>
          </span>
        </Lien>
      </li>
    ))}
  </ul>
);

export default BannerRack;
