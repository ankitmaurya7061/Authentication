const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const authRoutes = require('./src/routes/auth.routes');
const authMiddleware = require('./src/middleware/auth.middleware');

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);


// PROTECTED ROUTE
app.get('/api/profile', authMiddleware, (req, res) => {

    res.json({
        message: "Welcome to your profile",
        user: req.user
    });

});


mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log("MongoDB Connected");

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
})
.catch((error) => {
    console.log(error);
});