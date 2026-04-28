import React, { useState, useEffect } from 'react';
import evaluationService from '../../services/evaluationService';
import LoadingSpinner from '../common/LoadingSpinner';

const ChildEvaluationList = () => {
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEvals = async () => {
      try {
        const res = await evaluationService.getAllEvaluations();
        setEvaluations(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadEvals();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mt-4">
      <h2>Đánh giá của con</h2>
      <table className="table table-bordered">
        <thead>
          <tr><th>Học sinh ID</th><th>Nội dung</th><th>Điểm</th><th>Ngày tạo</th></tr>
        </thead>
        <tbody>
          {evaluations.map(e => (
            <tr key={e.id}>
              <td>{e.studentId}</td>
              <td>{e.content}</td>
              <td>{e.score ?? 'Chưa có điểm'}</td>
              <td>{new Date(e.createdDate).toLocaleString()}</td>
            </tr>
          ))}
          {evaluations.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">Chưa có đánh giá nào</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ChildEvaluationList;