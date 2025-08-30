const userModel = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

async function registerUser(req, res){
    const { userName, email, password, address, phone, userType, answer } = req.body;

   try{
    if(!userName || !email || !password || !address || !phone || !answer){
        return res.status(400).send({ message: 'All fields are required' });
    }
    const existingEmail = await userModel.findOne({
        email
    })
    if(existingEmail){
        return res.status(400).send({ message: 'Email already exists' });
    }

    const salt = bcrypt.genSaltSync(10);
    const hashPassword = bcrypt.hashSync(password, salt);
    await userModel.create({userName, email, password: hashPassword, address, phone, answer, userType });
    res.status(201).send({
        message: 'User registered successfully',
        user: { userName, email, address, phone, answer, userType }
    });
   }
   catch(error){
         console.error('Error registering user:', error);
        res.status(500).send({ message: 'Server error' });
   }
}

const loginUser = async (req, res) => {
    try{
        const { email, password} = req.body;

        if(!email || !password){
            return res.status(400).send({ message: 'Email and password are required' });
        }


        const user = await userModel.findOne({ email });
        if(!user){
            return res.status(404).send({message: 'User or Password mismatch not found' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            return res.status(400).send({message: 'Invalid password' });
        }
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '1d'});
        user.password = undefined; 
        res.status(200).send({
            message: 'User logged in successfully',
            user,
            token
        });
    }
    catch(error){
        console.error('Error logging in user:', error);
        res.status(500).send({ message: 'Server error' });
    }
}

module.exports = {
    registerUser,
    loginUser
}