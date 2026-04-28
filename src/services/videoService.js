import api from './api';

const uploadVideo = (formData) => {
  return api.post('/videos/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

const getVideosByStudent = (studentId) => api.get(`/videos/student/${studentId}`);
const getAllVideos = () => api.get('/videos');
const deleteVideo = (id) => api.delete(`/videos/${id}`);
const getVideoById = (id) => api.get(`/videos/${id}`);

const videoService = {
  uploadVideo,
  getVideosByStudent,
  getAllVideos,
  deleteVideo,
  getVideoById,
};

export default videoService;