import React, { useState, useEffect } from 'react';
import studentService from '../../services/studentService';
import LoadingSpinner from '../common/LoadingSpinner';

const StudentManager = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({ name: '', className: '', age: '', address: '' });
  const [parentAssign, setParentAssign] = useState({ studentId: '', parentId: '' });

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

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc muốn xoá học sinh này?')) {
      await studentService.deleteStudent(id);
      loadStudents();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingStudent) {
      await studentService.updateStudent(editingStudent.id, formData);
    } else {
      await studentService.createStudent(formData);
    }
    setShowModal(false);
    setEditingStudent(null);
    setFormData({ name: '', className: '', age: '', address: '' });
    loadStudents();
  };

  const handleAssignParent = async (e) => {
    e.preventDefault();
    await studentService.assignParent(parentAssign.parentId, parentAssign.studentId);
    alert('Gán phụ huynh thành công');
    setParentAssign({ studentId: '', parentId: '' });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-3">
        <h2>Quản lý học sinh</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Thêm học sinh
        </button>
      </div>
      <div className="card mb-4">
        <div className="card-header">Danh sách học sinh</div>
        <div className="card-body">
          <table className="table table-striped">
            <thead>
              <tr><th>ID</th><th>Tên</th><th>Lớp</th><th>Tuổi</th><th>Địa chỉ</th><th>Hành động</th></tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s.id}>
                  <td>{s.id}</td><td>{s.name}</td><td>{s.className}</td><td>{s.age}</td><td>{s.address}</td>
                  <td>
                    <button className="btn btn-sm btn-warning me-2" onClick={() => {
                      setEditingStudent(s);
                      setFormData({ name: s.name, className: s.className, age: s.age, address: s.address });
                      setShowModal(true);
                    }}>Sửa</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(s.id)}>Xoá</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-header">Gán phụ huynh cho học sinh</div>
        <div className="card-body">
          <form onSubmit={handleAssignParent} className="row g-3">
            <div className="col-auto">
              <input type="number" className="form-control" placeholder="Student ID" value={parentAssign.studentId} onChange={e => setParentAssign({...parentAssign, studentId: e.target.value})} required />
            </div>
            <div className="col-auto">
              <input type="number" className="form-control" placeholder="Parent User ID" value={parentAssign.parentId} onChange={e => setParentAssign({...parentAssign, parentId: e.target.value})} required />
            </div>
            <div className="col-auto">
              <button type="submit" className="btn btn-success">Gán</button>
            </div>
          </form>
        </div>
      </div>

      {/* Modal thêm/sửa học sinh */}
      {showModal && (
        <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={() => setShowModal(false)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{editingStudent ? 'Sửa học sinh' : 'Thêm học sinh'}</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label>Tên</label>
                    <input type="text" className="form-control" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label>Lớp</label>
                    <input type="text" className="form-control" value={formData.className} onChange={e => setFormData({...formData, className: e.target.value})} />
                  </div>
                  <div className="mb-3">
                    <label>Tuổi</label>
                    <input type="number" className="form-control" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
                  </div>
                  <div className="mb-3">
                    <label>Địa chỉ</label>
                    <input type="text" className="form-control" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Huỷ</button>
                  <button type="submit" className="btn btn-primary">Lưu</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentManager;