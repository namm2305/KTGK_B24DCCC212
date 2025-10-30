// src/components/PostCard.tsx

import React from 'react';
import { Post } from '../types/Post';
import { Link } from 'react-router-dom'; // Button Đọc thêm sử dụng Link [cite: 29]

interface PostCardProps {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onDelete }) => {
  // Mô tả ngắn (100 ký tự đầu) [cite: 27]
  const shortDescription = post.content.length > 100 
    ? post.content.substring(0, 100) + '...'
    : post.content;

  const handleDelete = () => {
    onDelete(post.id); // Gọi hàm xóa (có confirm dialog) [cite: 31]
  };

  return (
    <div className="post-card">
      
      {/* Ảnh thumbnail [cite: 27] */}
      <img 
        src={post.thumbnailUrl || 'https://via.placeholder.com/400x200?text=No+Image'} 
        alt={post.title} 
        className="w-full h-48 object-cover"
      />
      
      <div className="content">
        {/* Tiêu đề [cite: 27] */}
        <h3>{post.title}</h3>

        {/* Tác giả & Ngày đăng [cite: 27] */}
        <div className="meta">
          <span className="mr-3">Tác giả: {post.author}</span>
          <span>Ngày: {post.publishedDate}</span>
        </div>

        {/* Mô tả ngắn [cite: 27] */}
        <p>{shortDescription}</p>

        <div className="card-actions">
          {/* Button Đọc thêm [cite: 29] */}
          <Link to={`/posts/${post.id}`} className="btn btn-primary">Đọc thêm</Link>

          {/* Button Xóa [cite: 30] */}
          <button onClick={handleDelete} className="btn btn-danger" title="Xóa bài viết">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 100 2v6a1 1 0 100-2V8z" clipRule="evenodd" />
            </svg>
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;