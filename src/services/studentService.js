import api from './api';

const getAllStudents = () => api.get('/students');
const getStudentById = (id) => api.get(`/students/${id}`);
const createStudent = (data) => api.post('/students', data);
const updateStudent = (id, data) => api.put(`/students/${id}`, data);
const deleteStudent = (id) => api.delete(`/students/${id}`);
const assignParent = (parentId, studentId) =>
  api.post(`/students/assign-parent?parentId=${parentId}&studentId=${studentId}`);

const studentService = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  assignParent,
};

export default studentService;