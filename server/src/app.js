const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const bodyParser = require('body-parser');

//Import routes
const videoRoutes = require('./routes/videoRoutes');
const userRoutes = require('./routes/userRoutes');
const commentRoutes = require('./routes/commentRoutes');

//Initialize Express app
const app = express();

//Middleware
app.use(morgan('dev')); // Logging
app.use(cors()); // Enable CORS for all routes
app.use(bodyParser.json()); // Parse JSON bodies
app.use(bodyParser.urlencoded({ extended: true })); // Parse URL-encoded bodies

app.use((req, res, next) => {
    //check if the client accepts json
    if (!req.accepts('application/json')) {
        return res.status(406).json({ error: 'Not Acceptable', message: 'this API only supports application/json responses' });
    }

//set the content type header for responses
    res.setHeader('Content-Type', 'application/json');
    next();
});

// API routes
app.use('/api/videos', videoRoutes);
app.use('/api/users', userRoutes);
app.use('/api/comments', commentRoutes);

//Root route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to tiktok API' });
});

//404 error handling
app.use((req, res, next) => {
    res.status(404).json({ error: 'Not Found'});
});

//Error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error', message: process.env.NODE_ENV === 'development' ? err.message : 'An unexpected error occurred' });
});

module.exports = app;