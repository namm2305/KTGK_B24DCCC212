// src/pages/PostEdit.tsx

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Post } from '../types/Post';
import PostForm from '../components/PostForm';

interface PostEditProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const PostEdit: React.FC<PostEditProps> = ({ posts, setPosts }) => {
  const { id } = useParams<{ id: string }>(); // Lấy ID 
  const navigate = useNavigate();
  
  const postId = id ? parseInt(id) : null;
  const postToEdit = posts.find(p => p.id === postId); // Tìm bài viết cần sửa 

  if (!postToEdit) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl text-red-500">Bài viết cần sửa không tồn tại.</h2>
        <button onClick={() => navigate('/')} className="mt-4 text-blue-600 hover:underline">Quay lại Trang chủ</button>
      </div>
    );
  }

  // Xử lý Cập nhật bài viết
  const handleUpdate = (updatedPost: Post) => {
    // Cập nhật state posts
    const updatedPosts = posts.map(p => 
      p.id === updatedPost.id ? updatedPost : p
    );
    setPosts(updatedPosts);
    
    alert("Cập nhật thành công!"); // Hiển thị alert 
    
    navigate(`/posts/${updatedPost.id}`); // Chuyển về trang chi tiết 
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 shadow-md rounded-lg">
      <PostForm 
        initialPost={postToEdit} // Điền sẵn dữ liệu 
        onSubmit={handleUpdate} 
        isEdit={true}
      />
    </div>
  );
};

export default PostEdit;