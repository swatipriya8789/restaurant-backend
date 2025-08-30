const express = require('express');
const dotenv = require('dotenv');
connectDB = require('./config/db');

dotenv.config()

connectDB();
const app = express();

const PORT = process.env.PORT || 5000;

const testRoutes = require('./routes/testRoutes');
app.use(express.json());
app.use('/api/v1',testRoutes)
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/user', require('./routes/userRoutes'));
app.use('/api/v1/restaurant', require('./routes/restaurantRoutes'));
app.use('/api/v1/category', require('./routes/categoryRoutes'));
app.use('/api/v1/food', require('./routes/foodRoutes'));


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});