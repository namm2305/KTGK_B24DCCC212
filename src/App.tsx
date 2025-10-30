// src/App.tsx

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Post } from './types/Post';
import Navbar from './components/Navbar';
import PostList from './pages/PostList';
import PostDetail from './pages/PostDetail';
import PostCreate from './pages/PostCreate';
import PostEdit from './pages/PostEdit';

// 6 Bài viết mẫu ĐẦY ĐỦ THÔNG TIN và DÀI HƠN 50 KÝ TỰ
const initialPosts: Post[] = [
  { 
    id: 1, 
    title: "Tối ưu hiệu suất ứng dụng React với useMemo và useCallback", 
    author: "Thanh Tran", 
    thumbnailUrl: "https://images.unsplash.com/photo-1593720216127-1e5b106f2e8f?q=80&w=200&h=100", 
    content: "Hiệu suất là yếu tố then chốt trong ứng dụng React lớn. Việc sử dụng các Hooks như useMemo và useCallback giúp tránh việc re-render không cần thiết của các component con và tối ưu hóa chi phí tính toán, đặc biệt quan trọng với các danh sách lớn. Nội dung này dài hơn 50 ký tự để thỏa mãn yêu cầu validation.", 
    category: "Công nghệ", 
    publishedDate: "25/10/2025" 
  },
  { 
    id: 2, 
    title: "Sơn Đoòng: Khám phá hang động lớn nhất thế giới", 
    author: "Mai Linh", 
    thumbnailUrl: "https://images.unsplash.com/photo-1549479361-9c636f3c1d4a?q=80&w=200&h=100", 
    content: "Chuyến đi khám phá Sơn Đoòng là một trải nghiệm phiêu lưu mạo hiểm có một không hai tại Việt Nam. Từ việc chuẩn bị trang thiết bị đến hành trình bên trong hang động khổng lồ này, bài viết sẽ chia sẻ mọi thứ bạn cần biết. Nội dung này dài hơn 50 ký tự để thỏa mãn yêu cầu validation.", 
    category: "Du lịch", 
    publishedDate: "10/09/2025" 
  },
  { 
    id: 3, 
    title: "10 món ăn đường phố phải thử khi ghé thăm Sài Gòn", 
    author: "Văn An", 
    thumbnailUrl: "https://images.unsplash.com/photo-1555546252-a5417032d8a5?q=80&w=200&h=100", 
    content: "Ẩm thực Sài Gòn vô cùng đa dạng và phong phú. Từ Bánh Mì, Cơm Tấm cho đến Hủ Tiếu, bài viết này sẽ đưa bạn qua 10 món ăn ngon và địa điểm thưởng thức chúng, đảm bảo bạn sẽ có một hành trình ẩm thực đáng nhớ. Nội dung này dài hơn 50 ký tự để thỏa mãn yêu cầu validation.", 
    category: "Ẩm thực", 
    publishedDate: "01/08/2025" 
  },
  { 
    id: 4, 
    title: "Bí quyết cân bằng công việc và cuộc sống (Work-Life Balance) hiện đại", 
    author: "Minh Châu", 
    thumbnailUrl: "https://images.unsplash.com/photo-1522881459422-945b08e70f69?q=80&w=200&h=100", 
    content: "Trong thời đại kỹ thuật số, việc tách biệt công việc và cuộc sống cá nhân trở nên khó khăn hơn bao giờ hết. Bài viết này chia sẻ các kỹ thuật Pomodoro và quản lý thời gian hiệu quả để đạt được sự cân bằng bền vững. Nội dung này dài hơn 50 ký tự để thỏa mãn yêu cầu validation.", 
    category: "Đời sống", 
    publishedDate: "15/07/2025" 
  },
  { 
    id: 5, 
    title: "Tại sao nên chuyển từ JavaScript sang TypeScript trong dự án lớn?", 
    author: "Phạm Quang", 
    thumbnailUrl: "https://images.unsplash.com/photo-1502930225103-689e4c3d8e5e?q=80&w=200&h=100", 
    content: "TypeScript không chỉ là một superset của JavaScript mà còn mang lại sự an toàn về kiểu dữ liệu (type safety), giúp bắt lỗi sớm ngay trong quá trình phát triển, giảm thiểu lỗi runtime một cách đáng kể. Nội dung này dài hơn 50 ký tự để thỏa mãn yêu cầu validation.", 
    category: "Công nghệ", 
    publishedDate: "05/06/2025" 
  },
  { 
    id: 6, 
    title: "Review Chi tiết Khách sạn 5 sao mới nhất ở Phú Quốc", 
    author: "Hồng Nhung", 
    thumbnailUrl: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=200&h=100", 
    content: "Một kỳ nghỉ dưỡng sang trọng tại khu resort mới mở. Bài viết đánh giá chi tiết về dịch vụ, tiện nghi, ẩm thực và những trải nghiệm độc đáo tại đây, giúp bạn dễ dàng đưa ra quyết định đặt phòng. Nội dung này dài hơn 50 ký tự để thỏa mãn yêu cầu validation.", 
    category: "Du lịch", 
    publishedDate: "20/05/2025" 
  },
];

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  // Hàm xử lý Xóa Bài Viết
  const handleDeletePost = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter(post => post.id !== id));
      return true;
    }
    return false;
  };

  return (
    <Router>
      <Navbar />
      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<PostList posts={posts} onDelete={handleDeletePost} />} />
          <Route path="/posts" element={<PostList posts={posts} onDelete={handleDeletePost} />} />
          <Route path="/create" element={<PostCreate posts={posts} setPosts={setPosts} />} />
          <Route path="/posts/create" element={<PostCreate posts={posts} setPosts={setPosts} />} />
          <Route path="/posts/:id" element={<PostDetail posts={posts} onDelete={handleDeletePost} />} />
          <Route path="/posts/edit/:id" element={<PostEdit posts={posts} setPosts={setPosts} />} />
          <Route path="*" element={<h2 className="text-center mt-10 text-2xl text-red-500">404 - Không tìm thấy trang</h2>} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;