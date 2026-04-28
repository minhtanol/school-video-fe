import React, { useState, useEffect } from 'react';
import evaluationService from '../../services/evaluationService';
import studentService from '../../services/studentService';
import LoadingSpinner from '../common/LoadingSpinner';

const EvaluationForm = () => {
  const [students, setStudents] = useState([]);
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ studentId: '', content: '', score: '' });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [studentsRes, evalsRes] = await Promise.all([
        studentService.getAllStudents(),
        evaluationService.getAllEvaluations(), // backend chỉ trả về đánh giá do teacher này tạo
      ]);
      setStudents(studentsRes.data);
      setEvaluations(evalsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await evaluationService.updateEvaluation(editingId, {
          studentId: formData.studentId,
          content: formData.content,
          score: formData.score ? parseInt(formData.score) : null,
        });
        setMessage('Cập nhật đánh giá thành công');
      } else {
        await evaluationService.createEvaluation({
          studentId: formData.studentId,
          content: formData.content,
          score: formData.score ? parseInt(formData.score) : null,
        });
        setMessage('Tạo đánh giá thành công');
      }
      resetForm();
      loadData();
    } catch (err) {
      setMessage('Lỗi: ' + (err.response?.data || err.message));
    }
  };

  const resetForm = () => {
    setFormData({ studentId: '', content: '', score: '' });
    setEditingId(null);
  };

  const editEvaluation = (evalItem) => {
    setEditingId(evalItem.id);
    setFormData({
      studentId: evalItem.studentId,
      content: evalItem.content,
      score: evalItem.score || '',
    });
  };

  const deleteEvaluation = async (id) => {
    if (window.confirm('Xoá đánh giá này?')) {
      await evaluationService.deleteEvaluation(id);
      loadData();
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Form tạo/sửa */}
        <div className="col-md-5">
          <div className="card mb-4">
            <div className="card-header bg-primary text-white">
              {editingId ? 'Cập nhật đánh giá' : 'Tạo đánh giá mới'}
            </div>
            <div className="card-body">
              {message && <div className="alert alert-info">{message}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label>Học sinh</label>
                  <select className="form-select" value={formData.studentId} onChange={e => setFormData({...formData, studentId: e.target.value})} required>
                    <option value="">-- Chọn --</option>
                    {students.map(s => <option key={s.id} value={s.id}>{s.name} (ID:{s.id})</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label>Nội dung đánh giá</label>
                  <textarea className="form-control" rows="3" value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} required />
                </div>
                <div className="mb-3">
                  <label>Điểm (0-10)</label>
                  <input type="number" className="form-control" step="0.1" value={formData.score} onChange={e => setFormData({...formData, score: e.target.value})} />
                </div>
                <button type="submit" className="btn btn-primary">{editingId ? 'Cập nhật' : 'Tạo'}</button>
                {editingId && <button type="button" className="btn btn-secondary ms-2" onClick={resetForm}>Huỷ</button>}
              </form>
            </div>
          </div>
        </div>

        {/* Danh sách đánh giá đã tạo */}
        <div className="col-md-7">
          <div className="card">
            <div className="card-header bg-secondary text-white">Đánh giá của tôi</div>
            <div className="card-body">
              <table className="table table-sm">
                <thead>
                  <tr><th>Học sinh ID</th><th>Nội dung</th><th>Điểm</th><th>Ngày</th><th>Hành động</th></tr>
                </thead>
                <tbody>
                  {evaluations.map(e => (
                    <tr key={e.id}>
                      <td>{e.studentId}</td>
                      <td>{e.content.substring(0, 50)}...</td>
                      <td>{e.score ?? '—'}</td>
                      <td>{new Date(e.createdDate).toLocaleDateString()}</td>
                      <td>
                        <button className="btn btn-sm btn-warning me-2" onClick={() => editEvaluation(e)}>Sửa</button>
                        <button className="btn btn-sm btn-danger" onClick={() => deleteEvaluation(e.id)}>Xoá</button>
                      </td>
                    </tr>
                  ))}
                  {evaluations.length === 0 && <tr><td colSpan="5">Chưa có đánh giá nào</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EvaluationForm;