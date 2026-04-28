import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import PrivateRoute from './components/common/PrivateRoute';
import Login from './components/auth/Login';

// Admin
import StudentManager from './components/admin/StudentManager';
import VideoManager from './components/admin/VideoManager';
import EvaluationManager from './components/admin/EvaluationManager';

// Teacher
import VideoUpload from './components/teacher/VideoUpload';
import StudentEdit from './components/teacher/StudentEdit';
import EvaluationForm from './components/teacher/EvaluationForm';

// Parent
import ChildVideoList from './components/parent/ChildVideoList';
import ChildEvaluationList from './components/parent/ChildEvaluationList';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Login />} />
        <Route path="/admin/students" element={<PrivateRoute allowedRoles={['ADMIN']}><StudentManager /></PrivateRoute>} />
        <Route path="/admin/videos" element={<PrivateRoute allowedRoles={['ADMIN']}><VideoManager /></PrivateRoute>} />
        <Route path="/admin/evaluations" element={<PrivateRoute allowedRoles={['ADMIN']}><EvaluationManager /></PrivateRoute>} />
        <Route path="/teacher/videos" element={<PrivateRoute allowedRoles={['TEACHER']}><VideoUpload /></PrivateRoute>} />
        <Route path="/teacher/students" element={<PrivateRoute allowedRoles={['TEACHER']}><StudentEdit /></PrivateRoute>} />
        <Route path="/teacher/evaluations" element={<PrivateRoute allowedRoles={['TEACHER']}><EvaluationForm /></PrivateRoute>} />
        <Route path="/parent/videos" element={<PrivateRoute allowedRoles={['PARENT']}><ChildVideoList /></PrivateRoute>} />
        <Route path="/parent/evaluations" element={<PrivateRoute allowedRoles={['PARENT']}><ChildEvaluationList /></PrivateRoute>} />
      </Routes>
    </>
  );
}

export default App;