import React, { useState, useEffect } from 'react';
import videoService from '../../services/videoService';
import studentService from '../../services/studentService';
import LoadingSpinner from '../common/LoadingSpinner';

const VideoUpload = () => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStudents();
    loadVideos();
  }, []);

  const loadStudents = async () => {
    const res = await studentService.getAllStudents();
    setStudents(res.data);
  };

  const loadVideos = async () => {
    setLoading(true);
    try {
      const res = await videoService.getAllVideos();
      setVideos(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !selectedStudent) {
      setMessage('Vui lòng chọn file và học sinh');
      return;
    }
    const formData = new FormData();
    formData.append('file', file);
    formData.append('studentId', selectedStudent);
    formData.append('description', description);
    setUploading(true);
    try {
      await videoService.uploadVideo(formData);
      setMessage('Upload thành công!');
      setFile(null);
      setDescription('');
      setSelectedStudent('');
      loadVideos();
    } catch (err) {
      setMessage('Upload thất bại: ' + (err.response?.data || err.message));
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (videoId) => {
    if (window.confirm('Xoá video?')) {
      await videoService.deleteVideo(videoId);
      loadVideos();
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mt-4">
      <div className="card mb-4">
        <div className="card-header bg-primary text-white">Đăng tải video mới</div>
        <div className="card-body">
          {message && <div className="alert alert-info">{message}</div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Chọn học sinh</label>
              <select className="form-select" value={selectedStudent} onChange={e => setSelectedStudent(e.target.value)} required>
                <option value="">-- Chọn --</option>
                {students.map(s => <option key={s.id} value={s.id}>{s.name} (ID:{s.id})</option>)}
              </select>
            </div>
            <div className="mb-3">
              <label>Mô tả</label>
              <textarea className="form-control" rows="2" value={description} onChange={e => setDescription(e.target.value)} />
            </div>
            <div className="mb-3">
              <label>File video</label>
              <input type="file" className="form-control" accept="video/*" onChange={handleFileChange} required />
            </div>
            <button type="submit" className="btn btn-success" disabled={uploading}>
              {uploading ? 'Đang upload...' : 'Upload lên Cloudflare R2'}
            </button>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-header">Danh sách video đã tải lên</div>
        <div className="card-body">
          <div className="row">
            {videos.map(v => (
              <div className="col-md-4 mb-3" key={v.id}>
                <div className="card">
                  <div className="card-body">
                    <h6>{v.fileName}</h6>
                    <p>Học sinh ID: {v.studentId}<br />Mô tả: {v.description || 'Không'}</p>
                    <a href={v.googleDriveLink} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary me-2">Xem</a>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(v.id)}>Xoá</button>
                  </div>
                </div>
              </div>
            ))}
            {videos.length === 0 && <p>Chưa có video nào</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoUpload;