/* Gói chữ của trang đang mở (xem goi.js). Để riêng tệp này vì cả seo.js lẫn mọi mảnh giao diện đều cần. */
import { createContext, use } from 'react';

export const NgonNgu = createContext(null);
export const useGoi = () => use(NgonNgu);
