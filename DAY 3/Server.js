
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const studentRoutes = require('./routes/studentRoutes');
const logger = require('./middleware/logger');

const app = express();
const port = Number(process.env.PORT) || 3000;

// 1. Built-in middleware
app.use(express.json());

// 2. Custom logger middleware
app.use(logger);

// 3. Home route
app.get('/', (req, res) => {
    res.json({
        message: 'Student API is running',
        baseUrl: `http://localhost:${port}`,
        endpoints: {
            health: 'GET /health',
            createStudent: 'POST /api/students',
            getStudents: 'GET /api/students',
            getStudent: 'GET /api/students/:id',
            updateStudent: 'PUT /api/students/:id',
            deleteStudent: 'DELETE /api/students/:id'
        }
    });
});

// 4. Health route
app.get('/health', (req, res) => {
    res.json({
        status: 'ok'
    });
});

// 5. Student routes
app.use('/api/students', studentRoutes);

// 6. 404 route
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

// 7. Error handling middleware
app.use((error, req, res, next) => {

    if (res.headersSent) {
        return next(error);
    }

    if (
        error.status === 400 ||
        error.name === 'ValidationError' ||
        error.name === 'CastError' ||
        error.type === 'entity.parse.failed'
    ) {
        return res.status(400).json({
            error: error.message
        });
    }

    if (error.code === 11000) {
        return res.status(409).json({
            error: 'A student with that email already exists.'
        });
    }

    console.error(error);

    res.status(500).json({
        error: 'An unexpected server error occurred.'
    });
});

// 8. Start server and connect MongoDB
async function startServer() {

    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
        throw new Error('MONGODB_URI is not set. Check your .env file.');
    }

    await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 5000
    });

    console.log('MongoDB connected successfully!');

    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
}

startServer().catch((error) => {
    console.error(`Server startup failed: ${error.message}`);
    process.exitCode = 1;
});
