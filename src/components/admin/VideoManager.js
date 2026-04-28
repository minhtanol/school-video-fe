import React, { useState, useEffect } from 'react';
import videoService from '../../services/videoService';
import studentService from '../../services/studentService';
import LoadingSpinner from '../common/LoadingSpinner';

const VideoManager = () => {
  const [videos, setVideos] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStudentId, setFilterStudentId] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingVideo, setEditingVideo] = useState(null);
  const [formData, setFormData] = useState({ description: '' });

useEffect(() => {
  loadData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [filterStudentId]);
  const loadData = async () => {
    setLoading(true);
    try {
      const [videosRes, studentsRes] = await Promise.all([
        filterStudentId ? videoService.getVideosByStudent(filterStudentId) : videoService.getAllVideos(),
        studentService.getAllStudents(),
      ]);
      setVideos(videosRes.data);
      setStudents(studentsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Xoá video này?')) {
      await videoService.deleteVideo(id);
      loadData();
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await videoService.updateVideo(editingVideo.id, formData); // cần thêm update method trong videoService
    setShowModal(false);
    setEditingVideo(null);
    loadData();
  };

  // Mở modal sửa mô tả
  const editVideo = (video) => {
    setEditingVideo(video);
    setFormData({ description: video.description || '' });
    setShowModal(true);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Quản lý video (Admin)</h2>
        <div className="d-flex gap-2">
          <select className="form-select w-auto" value={filterStudentId} onChange={e => setFilterStudentId(e.target.value)}>
            <option value="">Tất cả học sinh</option>
            {students.map(s => <option key={s.id} value={s.id}>{s.name} (ID:{s.id})</option>)}
          </select>
          <button className="btn btn-secondary" onClick={() => setFilterStudentId('')}>Xoá lọc</button>
        </div>
      </div>

      <div className="row">
        {videos.map(v => (
          <div className="col-md-4 mb-3" key={v.id}>
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{v.fileName}</h5>
                <p><strong>Học sinh ID:</strong> {v.studentId}<br />
                   <strong>Giáo viên ID:</strong> {v.teacherId}<br />
                   <strong>Mô tả:</strong> {v.description || 'Không'}<br />
                   <strong>Kích thước:</strong> {(v.size / 1024).toFixed(2)} KB</p>
                <a href={v.googleDriveLink} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary me-2">Xem</a>
                <button className="btn btn-sm btn-warning me-2" onClick={() => editVideo(v)}>Sửa mô tả</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(v.id)}>Xoá</button>
              </div>
            </div>
          </div>
        ))}
        {videos.length === 0 && <div className="col-12"><p>Không có video nào.</p></div>}
      </div>

      {/* Modal sửa mô tả video */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={() => setShowModal(false)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Sửa mô tả video</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleUpdate}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label>Mô tả</label>
                    <textarea className="form-control" rows="3" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Đóng</button>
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

export default VideoManager;