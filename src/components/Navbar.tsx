// src/components/Navbar.tsx

import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar: React.FC = () => {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'nav-link active' : 'nav-link';

  return (
  <nav className="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo và Trang Chủ */}
          <div className="flex items-center">
            <div className="brand">
              <NavLink to="/" className="brand-link">MyBlog</NavLink>
            </div>
            <div className="flex space-x-4">
              <NavLink to="/" className={navClass}>Trang Chủ</NavLink>
            </div>
          </div>
          {/* Button Viết Bài */}
          <div>
            <NavLink to="/create" className="nav-button">Viết bài mới</NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;