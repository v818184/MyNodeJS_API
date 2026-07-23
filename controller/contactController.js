import { Contact } from '../Model/contactModel.js';

//Get list of all contacts 
export const getAllContact = async (req, res) => {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    if (!contacts) return res.status(404).json({ message: "No contact find", contacts })
    res.json({ message: "Contact fetched", contacts });
}

//Get contact by id
export const getContactById = async(req, res) => {   
    const id = req.params.id;
    const contacts = await Contact.findById(id).sort({ createdAt: -1 });
    if (!contacts) return res.status(404).json({ message: "No contact find", contacts })
    res.json({ message: "Contact fetched", contacts });
}

//Add contact 
export const addContact = async (req, res) => {
    const { name, age, email, location } = req.body;
    if(name == '' || email == '' || age == '' || location == '')
        return res.status(400).json({message: "All fields are required"});
    const saveContact = await Contact.create({
        name, age, email, location, user:req.user
    });
    res.json({ message: "Contact save successfully!", saveContact });
}

//Update contact 
export const updateContact = async(req,res)=>{
    const id = req.params.id;
    const { name, age, email, location } = req.body;
    const updateContact = await Contact.findByIdAndUpdate(id,{
        name, age, email, location
    }, {new:true});    
    if(!updateContact) return res.status(404).json({message:"Contact not found"})
        res.json({message:"Contact updated successfully", updateContact});
}

//Delete contact 
export const deleteContact = async(req,res)=>{
    const id = req.params.id;
    const deleteContact = await Contact.findByIdAndDelete(id);    
    if(!deleteContact) return res.status(404).json({message:"Contact not found"})
        res.json({message:"Contact deleted successfully"});
}

export const getContactByUserId = async (req,res)=>{
    const id = req.params.id;
    let contact = await Contact.find({user:id});
    if(!contact) return res.status(404).json({message:"Contact not found"});
    res.json({message:"User Specific contacts", contact});
}