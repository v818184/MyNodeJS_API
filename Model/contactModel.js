import mongoose from "mongoose";

const contactSchma = new mongoose.Schema({
    name:{type:String,require:true},
    age:{type:String,require:true},
    email:{type:String,require:true},
    location:{type:String,require:true},
    user:{type:mongoose.Schema.Types.ObjectId},
    createdAt:{type:Date,default:Date.now} 
});
export const Contact = mongoose.model("Contacts", contactSchma);