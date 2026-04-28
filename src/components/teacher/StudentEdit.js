import React, { useState, useEffect } from 'react';
import studentService from '../../services/studentService';
import LoadingSpinner from '../common/LoadingSpinner';

const StudentEdit = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', className: '', age: '', address: '' });

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const res = await studentService.getAllStudents();
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id) => {
    await studentService.updateStudent(id, formData);
    setEditingId(null);
    loadStudents();
  };

  const startEdit = (student) => {
    setEditingId(student.id);
    setFormData({
      name: student.name,
      className: student.className,
      age: student.age,
      address: student.address,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ name: '', className: '', age: '', address: '' });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mt-4">
      <h2>Chỉnh sửa thông tin học sinh (Giáo viên)</h2>
      <table className="table table-bordered">
        <thead className="table-secondary">
          <tr><th>ID</th><th>Tên</th><th>Lớp</th><th>Tuổi</th><th>Địa chỉ</th><th>Hành động</th></tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              {editingId === s.id ? (
                <>
                  <td><input type="text" className="form-control" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} /></td>
                  <td><input type="text" className="form-control" value={formData.className} onChange={e => setFormData({...formData, className: e.target.value})} /></td>
                  <td><input type="number" className="form-control" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} /></td>
                  <td><input type="text" className="form-control" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} /></td>
                  <td>
                    <button className="btn btn-success btn-sm me-2" onClick={() => handleUpdate(s.id)}>Lưu</button>
                    <button className="btn btn-secondary btn-sm" onClick={cancelEdit}>Huỷ</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{s.name}</td>
                  <td>{s.className}</td>
                  <td>{s.age}</td>
                  <td>{s.address}</td>
                  <td><button className="btn btn-warning btn-sm" onClick={() => startEdit(s)}>Sửa</button></td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-muted">Giáo viên chỉ được phép sửa thông tin, không thể xoá học sinh.</p>
    </div>
  );
};

export default StudentEdit;