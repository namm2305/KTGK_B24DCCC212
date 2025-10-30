// src/pages/PostCreate.tsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Post } from '../types/Post';
import PostForm from '../components/PostForm';

interface PostCreateProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const PostCreate: React.FC<PostCreateProps> = ({ posts, setPosts }) => {
  const navigate = useNavigate();

  // Xử lý lưu bài viết mới
  const handleCreate = (newPost: Post) => {
    // Thêm bài viết mới vào đầu danh sách
    setPosts([newPost, ...posts]);
    
    alert("Đăng bài thành công!"); // Hiển thị alert 
    
    navigate('/'); // Chuyển về trang chủ 
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 shadow-md rounded-lg">
      <PostForm 
        onSubmit={handleCreate} 
        isEdit={false}
      />
    </div>
  );
};

export default PostCreate;