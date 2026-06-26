import React, { useEffect, useState } from 'react';
import axios from 'axios';

const TeacherPositions = () => {
  // State lưu danh sách vị trí công tác (Tính năng 2.3)
  const [positions, setPositions] = useState([]);
  
  // State lưu thông tin form thêm mới (Tính năng 2.4)
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    des: '',
    isActive: true
  });

  // Hàm lấy danh sách vị trí từ Backend
  const fetchPositions = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/teacher-positions');
      if (res.data.success) {
        setPositions(res.data.data);
      }
    } catch (err) {
      console.error('Lỗi khi tải danh sách vị trí:', err);
    }
  };

  useEffect(() => {
    fetchPositions();
  }, []);

  // Hàm xử lý gửi dữ liệu tạo mới lên Backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/teacher-positions', formData);
      if (res.data.success) {
        alert('Tạo mới vị trí công tác thành công!');
        // Reset form
        setFormData({ name: '', code: '', des: '', isActive: true });
        // Tải lại danh sách ngay lập tức để hiển thị vị trí mới
        fetchPositions();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Có lỗi xảy ra khi tạo mới!');
    }
  };

  return (
    <div style={{ padding: '20px', display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
      
      {/* ---------------- 2.4: GIAO DIỆN TẠO MỚI VỊ TRÍ CÔNG TÁC ---------------- */}
      <div style={{ flex: '1', minWidth: '300px', maxWidth: '400px' }}>
        <h3>2.4 Tạo mới Vị trí công tác</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '4px' }}>Tên vị trí:</label>
            <input 
              type="text" 
              required 
              style={{ width: '100%', padding: '8px' }}
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })} 
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '4px' }}>Mã vị trí (Duy nhất):</label>
            <input 
              type="text" 
              required 
              style={{ width: '100%', padding: '8px' }}
              value={formData.code}
              onChange={e => setFormData({ ...formData, code: e.target.value })} 
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '4px' }}>Mô tả:</label>
            <textarea 
              rows="3" 
              style={{ width: '100%', padding: '8px' }}
              value={formData.des}
              onChange={e => setFormData({ ...formData, des: e.target.value })} 
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input 
              type="checkbox" 
              id="isActive"
              checked={formData.isActive}
              onChange={e => setFormData({ ...formData, isActive: e.target.checked })} 
            />
            <label htmlFor="isActive">Trạng thái hoạt động</label>
          </div>

          <button 
            type="submit" 
            style={{ background: '#007bff', color: '#fff', padding: '10px', border: 'none', cursor: 'pointer', borderRadius: '4px' }}
          >
            Lưu vị trí
          </button>
        </form>
      </div>

      {/* ---------------- 2.3: GIAO DIỆN DANH SÁCH VỊ TRÍ CÔNG TÁC ---------------- */}
      <div style={{ flex: '2', minWidth: '500px' }}>
        <h3>2.3 Danh sách Vị trí công tác</h3>
        <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#f2f2f2' }}>
              <th>Mã vị trí</th>
              <th>Tên vị trí</th>
              <th>Mô tả</th>
              <th>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {positions.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center' }}>Chưa có dữ liệu vị trí công tác</td>
              </tr>
            ) : (
              positions.map((p) => (
                <tr key={p._id}>
                  <td style={{ fontWeight: 'bold' }}>{p.code}</td>
                  <td>{p.name}</td>
                  <td>{p.des || 'Không có mô tả'}</td>
                  <td>
                    <span style={{ 
                      padding: '4px 8px', 
                      borderRadius: '4px', 
                      background: p.isActive ? '#e6f4ea' : '#feeedb',
                      color: p.isActive ? '#137333' : '#b06000',
                      fontSize: '14px'
                    }}>
                      {p.isActive ? 'Hoạt động' : 'Khóa'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default TeacherPositions;