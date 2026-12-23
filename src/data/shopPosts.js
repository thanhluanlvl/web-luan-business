/* Bài viết của tiệm: mỗi tệp JSON trong ./bai-viet là một bài, mới nhất lên đầu.
 * Thêm bài bằng tools/bai_viet_web.py (tự chép ảnh, sitemap, build, đưa lên). */
const files = import.meta.glob('./bai-viet/*.json', { eager: true, import: 'default' });

export const shopPosts = Object.values(files).sort(
  (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
);
