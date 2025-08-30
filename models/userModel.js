const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: [true, 'User name is required']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters long']
    },
    address : {
        type: String
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required']
    },
    userType: {
        type: String,
        default: 'client',
        enum: ['client', 'admin', 'vendor', 'driver']
    },
    profile: {
        type: String,
        default: 'https://example.com/default-profile.png'
    },
    answer: {
        type: String,
        require: [true, "Answer is required"]
    }
}, {
    timestamps: true})

module.exports = mongoose.model('User', userSchema);