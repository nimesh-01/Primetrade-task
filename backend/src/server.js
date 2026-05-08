const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// load env
dotenv.config();

// Connect to database
connectDB();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// Load routes
app.use('/api/v1/auth', require('./routes/v1/authRoutes'));

app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
