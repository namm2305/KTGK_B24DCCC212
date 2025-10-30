// src/pages/PostDetail.tsx

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Post } from '../types/Post';

interface PostDetailProps {
  posts: Post[];
  onDelete: (id: number) => void;
}

const PostDetail: React.FC<PostDetailProps> = ({ posts, onDelete }) => {
  const { id } = useParams<{ id: string }>(); // Lấy ID bài viết 
  const navigate = useNavigate();
  
  const postId = id ? parseInt(id) : null;
  const post = posts.find(p => p.id === postId);

  if (!post) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl text-red-500">Bài viết không tồn tại.</h2>
        <button onClick={() => navigate('/')} className="mt-4 text-blue-600 hover:underline">Quay lại Trang chủ</button>
      </div>
    );
  }

  const handleDelete = () => {
    // Gọi hàm xóa (parent thực hiện confirm và cập nhật state). Sau đó chuyển về trang chủ.
    onDelete(post.id);
    navigate('/');
  };

  return (
    <div className="post-detail container">
      <h1 className="text-4xl font-extrabold mb-4 text-gray-800">{post.title}</h1>
      
      <div className="text-sm text-gray-500 mb-6 border-b pb-4">
        <span className="mr-4">**Tác giả:** {post.author}</span>
        <span className="mr-4">**Ngày đăng:** {post.publishedDate}</span>
        <span className="mr-4">**Thể loại:** {post.category}</span>
      </div>

      <img 
        src={post.thumbnailUrl || 'https://via.placeholder.com/800x400?text=No+Image'} 
        alt={post.title} 
        className="w-full h-auto object-cover rounded-md mb-8"
      />

      <div className="prose max-w-none mb-10">
        <p className="whitespace-pre-wrap">{post.content}</p> {/* Hiển thị nội dung  */}
      </div>

      <div className="flex space-x-4 border-t pt-4">
        {/* Button Quay lại [cite: 54] */}
        <button 
          onClick={() => navigate('/')} 
          className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded transition duration-300"
        >
          &larr; Quay lại
        </button>

        {/* Button Chỉnh sửa [cite: 55] */}
        <button 
          onClick={() => navigate(`/posts/edit/${post.id}`)} 
          className="bg-yellow-600 hover:bg-yellow-700 text-white font-medium py-2 px-4 rounded transition duration-300"
        >
          Chỉnh sửa
        </button>
        
        {/* Button Xóa bài viết [cite: 56] */}
        <button 
          onClick={handleDelete} 
          className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded transition duration-300"
        >
          Xóa bài viết
        </button>
      </div>
    </div>
  );
};

export default PostDetail;