import { User } from "../Model/userModel.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';


//Get list of all users 
export const getAllUser = async (req, res) => {
    const user = await User.find()
    if (!user) return res.status(404).json({ message: "No user find", user })
    if(user.length<1) return res.json({message:"User not found", user})
        res.json({ message: "All Users fetched", user });
}
//User Register method
export const registerUser = async(req,res)=>{
    const {username, email, password} = req.body;    
    if(username == '' || email == '' || password == '')
        return res.status(400).json({message: "All fields are required...!"});
    let user = await User.findOne({email});
    if(user) return res.json({message: "User already exists....!"});
    const hassPass = await bcrypt.hash(password,10);    
    user = await User.create({
        username,email,password:hassPass
    });
    res.json({message:"User Register Successfully...!", user});
}

//User Login method
export const loginUser = async (req,res)=>{
    const {email,password} = req.body;
    if(email == '' || password == '')
        return res.status(400).json({message: "All fields are required...!"});
    const user = await User.findOne({email});
    if(!user) return res.json({message:"User not found"});
    const validPass = await bcrypt.compare(password,user.password);
    if(!validPass) return res.json({message:"Invalid credential"});
    // Sign the token with payload, secret key, and expiration time
    const token = jwt.sign({userId: user._id}, process.env.JWT_Secret, { expiresIn: '5m' });    
    res.json({message:`Welcome back ${user.username}`, token});
}