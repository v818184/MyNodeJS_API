import express from 'express'
import { loginUser, registerUser, getAllUser } from '../controller/userController.js';


const router = express.Router();


//Get All Users
router.get('/', getAllUser);
//User Register 
router.post('/register', registerUser)
//User Login
router.post('/login', loginUser)

export default router;