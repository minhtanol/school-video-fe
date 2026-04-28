import React, { useState, useEffect } from 'react';
import videoService from '../../services/videoService';
import LoadingSpinner from '../common/LoadingSpinner';

const ChildVideoList = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadVideos = async () => {
      try {
        const res = await videoService.getAllVideos(); // backend sẽ chỉ trả về video của con mình
        setVideos(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadVideos();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mt-4">
      <h2>Video bài giảng của con</h2>
      <div className="row">
        {videos.map(v => (
          <div className="col-md-4 mb-3" key={v.id}>
            <div className="card">
              <div className="card-body">
                <h5>{v.fileName}</h5>
                <p>Học sinh ID: {v.studentId}<br />Mô tả: {v.description}</p>
                <a href={v.googleDriveLink} className="btn btn-primary" target="_blank" rel="noreferrer">Xem video</a>
              </div>
            </div>
          </div>
        ))}
        {videos.length === 0 && <p>Chưa có video nào dành cho con bạn.</p>}
      </div>
    </div>
  );
};

export default ChildVideoList;