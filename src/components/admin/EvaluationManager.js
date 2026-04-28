import React, { useState, useEffect } from 'react';
import evaluationService from '../../services/evaluationService';
import studentService from '../../services/studentService';
import LoadingSpinner from '../common/LoadingSpinner';

const EvaluationManager = () => {
  const [evaluations, setEvaluations] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStudentId, setFilterStudentId] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingEval, setEditingEval] = useState(null);
  const [formData, setFormData] = useState({ content: '', score: '' });
  
useEffect(() => {
  loadData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [filterStudentId]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [evalsRes, studentsRes] = await Promise.all([
        evaluationService.getAllEvaluations(),
        studentService.getAllStudents(),
      ]);
      let filtered = evalsRes.data;
      if (filterStudentId) {
        filtered = filtered.filter(e => e.studentId === parseInt(filterStudentId));
      }
      setEvaluations(filtered);
      setStudents(studentsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Xoá đánh giá này?')) {
      await evaluationService.deleteEvaluation(id);
      loadData();
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await evaluationService.updateEvaluation(editingEval.id, {
      studentId: editingEval.studentId,
      content: formData.content,
      score: formData.score ? parseInt(formData.score) : null
    });
    setShowModal(false);
    setEditingEval(null);
    loadData();
  };

  const editEval = (evalItem) => {
    setEditingEval(evalItem);
    setFormData({ content: evalItem.content, score: evalItem.score || '' });
    setShowModal(true);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-3">
        <h2>Quản lý đánh giá</h2>
        <div className="d-flex gap-2">
          <select className="form-select w-auto" value={filterStudentId} onChange={e => setFilterStudentId(e.target.value)}>
            <option value="">Tất cả học sinh</option>
            {students.map(s => <option key={s.id} value={s.id}>{s.name} (ID:{s.id})</option>)}
          </select>
          <button className="btn btn-secondary" onClick={() => setFilterStudentId('')}>Xoá lọc</button>
        </div>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr><th>ID</th><th>Học sinh ID</th><th>Nội dung</th><th>Điểm</th><th>Giáo viên ID</th><th>Ngày tạo</th><th>Hành động</th></tr>
        </thead>
        <tbody>
          {evaluations.map(e => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.studentId}</td>
              <td>{e.content}</td>
              <td>{e.score ?? '—'}</td>
              <td>{e.teacherId}</td>
              <td>{new Date(e.createdDate).toLocaleDateString()}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => editEval(e)}>Sửa</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(e.id)}>Xoá</button>
                </td>
            </tr>
          ))}
          {evaluations.length === 0 && <tr><td colSpan="7" className="text-center">Chưa có đánh giá nào.</td></tr>}
        </tbody>
      </table>

      {/* Modal sửa đánh giá */}
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={() => setShowModal(false)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Sửa đánh giá</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleUpdate}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label>Nội dung</label>
                    <textarea className="form-control" rows="3" value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label>Điểm (0-10)</label>
                    <input type="number" className="form-control" step="0.1" value={formData.score} onChange={e => setFormData({...formData, score: e.target.value})} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Huỷ</button>
                  <button type="submit" className="btn btn-primary">Cập nhật</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EvaluationManager;