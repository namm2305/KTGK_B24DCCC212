// src/pages/PostList.tsx

import React, { useState, useMemo } from 'react';
import { Post } from '../types/Post';
import PostCard from '../components/PostCard';
import { useNavigate } from 'react-router-dom'; // Sử dụng useNavigate()

interface PostListProps {
  posts: Post[];
  onDelete: (id: number) => void;
}

const PostList: React.FC<PostListProps> = ({ posts, onDelete }) => {
  const navigate = useNavigate();
  const [filterText, setFilterText] = useState('');

  // Lọc bài viết theo tiêu đề (Filter)
  const filteredPosts = useMemo(() => {
    return posts.filter(post =>
      post.title.toLowerCase().includes(filterText.toLowerCase())
    );
  }, [posts, filterText]);

  return (
    <div className="py-6">
      <h1 className="text-3xl font-bold mb-6">Trang Chủ - Quản Lý Bài Viết</h1>

      {/* Hiển thị tổng số bài viết */}
      <p className="mb-4 text-gray-600">
        **Tổng số bài viết:** {filteredPosts.length} / {posts.length}
      </p>

      <div className="flex justify-between items-center mb-6 space-x-4">
        {/* Input Filter theo tiêu đề */}
        <input
          type="text"
          placeholder="Lọc theo tiêu đề..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          className="flex-grow border border-gray-300 rounded-md shadow-sm p-3 focus:ring-blue-500 focus:border-blue-500"
        />
        
        {/* Button Viết bài mới */}
        <button
          onClick={() => navigate('/create')} 
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-300 whitespace-nowrap"
        >
          Viết bài mới
        </button>
      </div>

      {/* Hiển thị danh sách bài viết dạng card/grid (3 cột) */}
      <div className="post-grid">
        {filteredPosts.map(post => (
          <PostCard key={post.id} post={post} onDelete={onDelete} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <p className="text-center text-gray-500 mt-10">Không tìm thấy bài viết nào.</p>
      )}
    </div>
  );
};

export default PostList;