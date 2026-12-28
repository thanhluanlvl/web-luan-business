/*
 * Vạch vàng chạy trên đầu trang trong lúc chờ tải bài hoặc công cụ (kiểu .dang-mo trong index.css).
 * Chuyển trang mà mạng chậm thì React giữ nguyên trang cũ, không có vạch này khách tưởng bấm không ăn.
 */
let dangCho = 0;

export function dangMo(hua) {
  if (typeof document !== 'undefined') {
    const doi = (them) => {
      dangCho += them;
      document.documentElement.classList.toggle('dang-mo', dangCho > 0);
    };
    doi(1);
    hua.then(() => doi(-1), () => doi(-1));
  }
  return hua;
}
