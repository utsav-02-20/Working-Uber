const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const cors = require('cors');
const connectDB = require('./db/db');
const cookieParser = require('cookie-parser');
// route for users
const userRoutes = require('./routes/user.routes');
// route for captain
const captainRoutes = require("./routes/captain.routes");


const app = express();
app.use(cookieParser());

// Connect to MongoDB
connectDB();

const allowedOrigins = process.env.CLIENT_URL
    ? process.env.CLIENT_URL.split(',').map((origin) => origin.trim())
    : true;

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route
app.get('/', (req, res) => {
    res.send('Hello, world!');
});
app.use(['/users', '/user'], userRoutes);
app.use('/captain', captainRoutes);

module.exports = app; 