import React, { useEffect, useState } from 'react';
import axios from 'axios';

const TeacherList = () => {
  const [teachers, setTeachers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchTeachers = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/teachers?page=${page}&limit=5`);
      setTeachers(res.data.data);
      setTotalPages(res.data.pagination.totalPages);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, [page]);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Danh sách giáo viên</h2>
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f2f2f2' }}>
            <th>Mã GV</th>
            <th>Tên</th>
            <th>Email</th>
            <th>SĐT</th>
            <th>Trạng thái</th>
            <th>Địa chỉ</th>
            <th>Vị trí công tác</th>
            <th>Học vấn</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((t) => (
            <tr key={t._id}>
              <td>{t.code}</td>
              <td>{t.userId?.name}</td>
              <td>{t.userId?.email}</td>
              <td>{t.userId?.phoneNumber}</td>
              <td>{t.isActive ? 'Đang hoạt động' : 'Tạm dừng'}</td>
              <td>{t.userId?.address}</td>
              <td>{t.teacherPositions?.map((p) => p.name).join(', ')}</td>
              <td>{t.degrees ? `${t.degrees.type} - Trường: ${t.degrees.school}` : 'Chưa cập nhật'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phân trang UI */}
      <div style={{ marginTop: '15px' }}>
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Trước</button>
        <span style={{ margin: '0 10px' }}>Trang {page} / {totalPages}</span>
        <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Sau</button>
      </div>
    </div>
  );
};

export default TeacherList;