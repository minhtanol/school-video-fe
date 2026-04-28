import api from './api';

const getAllEvaluations = () => api.get('/evaluations');
const getEvaluationsByStudent = (studentId) => api.get(`/evaluations/student/${studentId}`);
const createEvaluation = (data) => api.post('/evaluations', data);
const updateEvaluation = (id, data) => api.put(`/evaluations/${id}`, data);
const deleteEvaluation = (id) => api.delete(`/evaluations/${id}`);

const evaluationService = {
  getAllEvaluations,
  getEvaluationsByStudent,
  createEvaluation,
  updateEvaluation,
  deleteEvaluation,
};

export default evaluationService;