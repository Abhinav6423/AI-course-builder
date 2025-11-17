// index.js
import dotenv from 'dotenv';
dotenv.config();
import express from 'express';


import courseRoutes from './routes/course.route.js';

const app = express();

// Middlewares
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send('AI Course Builder API is running');
});

// Course routes
app.use('/api/courses', courseRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
