import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import TeacherList from './components/TeacherList';
import CreateTeacher from './components/CreateTeacher';
import TeacherPositions from './components/TeacherPositions';

function App() {
  return (
    <Router>
      <div style={{ fontFamily: 'Arial, sans-serif' }}>
        {/* Thanh Menu điều hướng nhanh */}
        <nav style={{ background: '#333', padding: '15px', display: 'flex', gap: '20px' }}>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Danh sách Giáo viên (2.1)</Link>
          <Link to="/create-teacher" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Thêm Giáo viên (2.2)</Link>
          <Link to="/positions" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Vị trí công tác (2.3 & 2.4)</Link>
        </nav>

        {/* Khu vực hiển thị nội dung các trang */}
        <div style={{ marginTop: '20px' }}>
          <Routes>
            <Route path="/" element={<TeacherList />} />
            <Route path="/create-teacher" element={<CreateTeacher />} />
            <Route path="/positions" element={<TeacherPositions />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;