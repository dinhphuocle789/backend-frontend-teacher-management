import TeacherPosition from '../models/TeacherPosition.js';

// 1.4: GET /teacher-positions
export const getPositions = async (req, res) => {
  try {
    const positions = await TeacherPosition.find({ isDeleted: false });
    res.status(200).json({ success: true, data: positions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 1.5: POST /teacher-positions
export const createPosition = async (req, res) => {
  try {
    const { name, code, des, isActive } = req.body;

    const codeExists = await TeacherPosition.findOne({ code });
    if (codeExists) return res.status(400).json({ message: 'Mã vị trí công tác đã tồn tại!' });

    const newPosition = await TeacherPosition.create({ name, code, des, isActive });
    res.status(201).json({ success: true, data: newPosition });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};