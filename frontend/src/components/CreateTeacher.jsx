import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CreateTeacher = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phoneNumber: '', address: '', identity: '', dob: '',
    startDate: '', degrees: { type: 'Cử nhân', school: '', major: '', year: 2024, isGraduated: true },
    teacherPositions: []
  });
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    // Load vị trí công tác để chọn lựa (select multiple or single)
    axios.get('http://localhost:5000/api/teacher-positions')
      .then(res => setPositions(res.data.data))
      .catch(err => console.log(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/teachers', formData);
      alert('Tạo giáo viên thành công! Mã GV tự động sinh: ' + res.data.data.code);
    } catch (err) {
      alert(err.response?.data?.message || 'Có lỗi xảy ra');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px' }}>
      <h2>Thêm Giáo Viên Mới</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="text" placeholder="Họ tên" required onChange={e => setFormData({...formData, name: e.target.value})} />
        <input type="email" placeholder="Email (Duy nhất)" required onChange={e => setFormData({...formData, email: e.target.value})} />
        <input type="text" placeholder="Số điện thoại" onChange={e => setFormData({...formData, phoneNumber: e.target.value})} />
        <input type="text" placeholder="Địa chỉ cư trú" onChange={e => setFormData({...formData, address: e.target.value})} />
        <input type="text" placeholder="CMND / Căn cước" onChange={e => setFormData({...formData, identity: e.target.value})} />
        <label>Ngày sinh: <input type="date" onChange={e => setFormData({...formData, dob: e.target.value})} /></label>
        
        <label>Chọn vị trí công tác:
          <select multiple onChange={e => {
            const values = Array.from(e.target.selectedOptions, option => option.value);
            setFormData({...formData, teacherPositions: values});
          }}>
            {positions.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
          </select>
        </label>

        <fieldset>
          <legend>Học vấn</legend>
          <input type="text" placeholder="Trường đào tạo" onChange={e => setFormData({...formData, degrees: {...formData.degrees, school: e.target.value}})} />
          <input type="text" placeholder="Chuyên ngành" onChange={e => setFormData({...formData, degrees: {...formData.degrees, major: e.target.value}})} />
        </fieldset>

        <button type="submit" style={{ background: 'green', color: '#fff', padding: '10px' }}>Tạo Mới</button>
      </form>
    </div>
  );
};

export default CreateTeacher;