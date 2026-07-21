import express from 'express'
import bodyParser from 'express'
import mongoose from 'mongoose';
import {config} from 'dotenv'
import userRouter from './routes/userRoute.js';
import contactRouter from './routes/contactRoute.js'
import cors from 'cors'

const app = express();
app.use(bodyParser.json());

config({path:'.env'})

//Cors
app.use(cors({
    origin:true,
    methods:["POST","GET","DELETE","PUT"],
    credentials:true
}))


//mongodb setup
mongoose.connect(process.env.MongoUrl,
    { "dbName": "Contact_Api" }
).then(() => console.log('mongodb conneted successfully')).catch((err) => console.log(err));

app.use('/api/user', userRouter);

app.use('/api/contacts', contactRouter);

// app.get('/api/contacts', getAllContact);
// app.get('/api/contacts/:id', getContactById);
//app.post('/api/contacts/add', addContact);
//app.put('/api/contacts/:id', updateContact);
//app.delete('/api/contacts/:id', deleteContact);
//app.post('/api/user/register', registerUser)
//app.post('/api/user/login', loginUser)

const port = 3000;
app.listen(port, () => console.log(`Server is running on port ${port}`));
