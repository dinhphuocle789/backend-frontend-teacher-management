import express from 'express';
import { getPositions, createPosition } from '../controllers/positionController.js';
const router = express.Router();

router.route('/').get(getPositions).post(createPosition);
export default router;