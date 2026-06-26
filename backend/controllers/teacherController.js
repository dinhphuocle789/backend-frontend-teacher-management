import Teacher from '../models/Teacher.js';
import User from '../models/User.js';

// Hàm helper sinh ngẫu nhiên 10 chữ số độc nhất
const generateTeacherCode = async () => {
  let code;
  let exists = true;
  while (exists) {
    code = Math.floor(1000000000 + Math.random() * 9000000000).toString();
    const check = await Teacher.findOne({ code });
    if (!check) exists = false;
  }
  return code;
};

// 1.1 + 1.2: GET /teachers (Lấy danh sách + Phân trang)
export const getTeachers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Lọc các bản ghi chưa bị xóa
    const total = await Teacher.countDocuments({ isDeleted: false });
    
    const teachers = await Teacher.find({ isDeleted: false })
      .populate({
        path: 'userId',
        match: { isDeleted: false }, // Chỉ lấy user chưa bị xóa
        select: 'name email phoneNumber address identity dob role'
      })
      .populate('teacherPositions')
      .skip(skip)
      .limit(limit);

    // Filter bỏ những bản ghi bị lỗi liên kết user nếu có
    const filteredTeachers = teachers.filter(t => t.userId !== null);

    res.status(200).json({
      success: true,
      data: filteredTeachers,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 1.3: POST /teachers (Tạo mới giáo viên)
export const createTeacher = async (req, res) => {
  try {
    const { name, email, phoneNumber, address, identity, dob, startDate, endDate, teacherPositions, degrees } = req.body;

    // Kiểm tra trùng email trước khi tạo User
    const emailExists = await User.findOne({ email });
    if (emailExists) return res.status(400).json({ message: 'Email đã tồn tại trong hệ thống!' });

    // B1: Tạo User
    const newUser = await User.create({ name, email, phoneNumber, address, identity, dob, role: 'TEACHER' });

    // B2: Tự động sinh mã giáo viên ngẫu nhiên 10 số duy nhất
    const uniqueCode = await generateTeacherCode();

    // B3: Tạo Teacher gắn kết với User qua userId
    const newTeacher = await Teacher.create({
      userId: newUser._id,
      code: uniqueCode,
      startDate,
      endDate,
      teacherPositions,
      degrees
    });

    res.status(201).json({ success: true, data: newTeacher });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};