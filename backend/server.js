import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import teacherRoutes from './routes/teacherRoutes.js';
import positionRoutes from './routes/positionRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json()); // Cho phép parse JSON body request

// Khai báo APIs endpoints
app.use('/api/teachers', teacherRoutes);
app.use('/api/teacher-positions', positionRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server chạy trên port ${PORT}`));