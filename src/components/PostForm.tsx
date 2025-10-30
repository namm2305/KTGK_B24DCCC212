// src/components/PostForm.tsx

import React, { useState } from 'react';
import { Post } from '../types/Post';
import { useNavigate } from 'react-router-dom'; // Sử dụng useNavigate() để điều hướng [cite: 22]

interface PostFormProps {
  initialPost?: Post; // Dữ liệu hiện tại nếu là trang sửa [cite: 59]
  onSubmit: (post: Post) => void;
  isEdit: boolean;
}

const PostForm: React.FC<PostFormProps> = ({ initialPost, onSubmit, isEdit }) => {
  const navigate = useNavigate();
  const [postData, setPostData] = useState<Omit<Post, 'id' | 'publishedDate'>>(
    initialPost
      ? (({ id, publishedDate, ...rest }: Post) => rest)(initialPost) // Loại bỏ id và publishedDate từ initialPost
      : {
          title: '', // Tiêu đề (input text) [cite: 37]
          author: '', // Tác giả (input text) [cite: 38]
          thumbnailUrl: '', // URL ảnh thumbnail (input text) [cite: 39]
          content: '', // Nội dung bài viết (textarea) [cite: 40]
          category: 'Công nghệ', // Thể loại/Category (select) [cite: 41]
        }
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = ['Công nghệ', 'Du lịch', 'Ẩm thực', 'Đời sống', 'Khác']; // Thể loại [cite: 41]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const name = e.target.name as keyof Omit<Post, 'id' | 'publishedDate'>;
    const value = e.target.value;
    setPostData(prev => ({ ...prev, [name]: value } as unknown as Omit<Post, 'id' | 'publishedDate'>));
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!postData.title || postData.title.length < 10) { // Tiêu đề: Bắt buộc, ít nhất 10 ký tự [cite: 43]
      newErrors.title = 'Tiêu đề bắt buộc và phải có ít nhất 10 ký tự.';
    }
    if (!postData.author || postData.author.length < 3) { // Tác giả: Bắt buộc, ít nhất 3 ký tự [cite: 44]
      newErrors.author = 'Tác giả bắt buộc và phải có ít nhất 3 ký tự.';
    }
    if (!postData.content || postData.content.length < 50) { // Nội dung: Bắt buộc, ít nhất 50 ký tự [cite: 45]
      newErrors.content = 'Nội dung bắt buộc và phải có ít nhất 50 ký tự.';
    }
    // Thêm validation cho các trường khác nếu cần
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const submittedPost: Post = {
        id: initialPost?.id || Date.now(), // Sử dụng ID hiện tại hoặc ID mới
        title: postData.title,
        author: postData.author,
        thumbnailUrl: postData.thumbnailUrl,
        content: postData.content,
        category: postData.category,
        publishedDate: isEdit ? initialPost!.publishedDate : new Date().toLocaleDateString('vi-VN'), // Ngày đăng = ngày hiện tại [cite: 49]
      };
      onSubmit(submittedPost);
    }
  };
  
  const handleCancel = () => {
    if(isEdit && initialPost?.id){
        // Quay lại trang chi tiết (không lưu) [cite: 62]
        navigate(`/posts/${initialPost.id}`); 
    } else {
        // Quay lại trang chủ [cite: 47]
        navigate('/'); 
    }
  };

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <h2 className="form-title">{isEdit ? 'Chỉnh Sửa Bài Viết' : 'Tạo Bài Viết Mới'}</h2>
      
      {/* Input Tiêu đề */}
      <div>
        <label>Tiêu đề *</label>
        <input
          type="text"
          name="title"
          value={postData.title}
          onChange={handleChange}
        />
        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
      </div>

      {/* Input Tác giả */}
      <div>
        <label>Tác giả *</label>
        <input
          type="text"
          name="author"
          value={postData.author}
          onChange={handleChange}
        />
        {errors.author && <p className="text-red-500 text-xs mt-1">{errors.author}</p>}
      </div>

      {/* Input URL ảnh thumbnail */}
      <div>
        <label>URL Ảnh Thumbnail</label>
        <input
          type="text"
          name="thumbnailUrl"
          value={postData.thumbnailUrl}
          onChange={handleChange}
        />
      </div>

      {/* Input Thể loại */}
      <div>
        <label>Thể loại</label>
        <select
          name="category"
          value={postData.category}
          onChange={handleChange}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
      
      {/* Textarea Nội dung bài viết (ít nhất 10 dòng) [cite: 40]*/}
      <div>
        <label>Nội dung bài viết *</label>
        <textarea
          name="content"
          rows={10}
          value={postData.content}
          onChange={handleChange}
        ></textarea>
        {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content}</p>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">{isEdit ? 'Cập nhật' : 'Đăng bài'}</button>
        <button type="button" onClick={handleCancel} className="btn btn-secondary">Hủy</button>
      </div>
    </form>
  );
};

export default PostForm;