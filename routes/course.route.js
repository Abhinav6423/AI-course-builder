// routes/courseRoutes.js
import express from 'express';
import {generateCourse} from '../controllers/course.controller.js';

const router = express.Router();

// POST /api/courses/generate
router.post('/generate', generateCourse);

export default router;
