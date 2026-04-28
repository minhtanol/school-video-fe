import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../../services/authService';

const Header = () => {
  const navigate = useNavigate();
  const { role, username } = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (!role) return null; // Nếu chưa login thì không hiển thị menu

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          School Video Management
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            {role === 'ADMIN' && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/admin/students">Quản lý học sinh</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/admin/videos">Quản lý video</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/admin/evaluations">Quản lý đánh giá</Link></li>
              </>
            )}
            {role === 'TEACHER' && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/teacher/videos">Quản lý video</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/teacher/students">Danh sách học sinh</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/teacher/evaluations">Đánh giá học sinh</Link></li>
              </>
            )}
            {role === 'PARENT' && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/parent/videos">Video của con</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/parent/evaluations">Đánh giá của con</Link></li>
              </>
            )}
          </ul>
          <span className="navbar-text text-white me-3">Xin chào, {username} ({role})</span>
          <button className="btn btn-outline-light" onClick={handleLogout}>Đăng xuất</button>
        </div>
      </div>
    </nav>
  );
};

export default Header;