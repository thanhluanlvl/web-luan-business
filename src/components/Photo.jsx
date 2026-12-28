import SIZES from '../data/anh.json';

/*
 * Ảnh trên web: lấy kích thước và các bản nhỏ từ src/data/anh.json (do scripts/anh.py ghi),
 * nên trang không giật khi ảnh hiện ra và điện thoại không phải tải ảnh to.
 * anh.json: { "/anh/<tên ảnh>.webp": [rộng, cao, [các bề rộng nhỏ đã có]] }
 */
const Photo = ({ src, alt = '', sizes = '100vw', priority = false, className, position, ...rest }) => {
  const [width, height, small = []] = SIZES[src] || [];
  const srcSet = small.length
    ? [...small.map((w) => `${src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`), `${src} ${width}w`].join(', ')
    : undefined;

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={width}
      height={height}
      alt={alt}
      className={className}
      style={position ? { objectPosition: position } : undefined}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? undefined : 'async'}
      {...rest}
    />
  );
};

export default Photo;
