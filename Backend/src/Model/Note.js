import mongoose from "mongoose";
// 1 Create a Schema
const noteSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    Content:{
        type:String,
        required:true,
    },
},
{timestamps:true});

//Model based of the schema
const Note = mongoose.model("Note",noteSchema);

export default Note