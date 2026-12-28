/* Dữ liệu có cấu trúc cho Google. Thay "<" để chữ trong bài không đóng nhầm thẻ script. */
const JsonLd = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
);

export default JsonLd;
