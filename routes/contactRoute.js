import express from 'express'
import { Authenticate } from '../middleware/Auth.js';
import { 
    addContact, 
    deleteContact, 
    getAllContact, 
    getContactById, 
    getContactByUserId, 
    updateContact 
} from '../controller/contactController.js';


const router = express.Router();

//Get All Contacts 
router.get('/', getAllContact);
//Get Contact by id
router.get('/:id', getContactById);
//Create Contact 
router.post('/add', Authenticate, addContact);
//Update Contact 
router.put('/:id', Authenticate, updateContact);
//Delete contact
router.delete('/:id', Authenticate, deleteContact);

//Get Contat by UserId
router.get('/userid/:id', getContactByUserId);

export default router;