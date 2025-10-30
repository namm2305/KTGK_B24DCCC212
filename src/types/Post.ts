// src/types/Post.ts

export interface Post {
  id: number;
  title: string;
  author: string;
  thumbnailUrl: string;
  content: string;
  category: 'Công nghệ' | 'Du lịch' | 'Ẩm thực' | 'Đời sống' | 'Khác';
  publishedDate: string; // Sử dụng string cho đơn giản (ví dụ: "DD/MM/YYYY")
}