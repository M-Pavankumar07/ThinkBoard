import Note from "../Model/Note.js"


export async function getAllNotes(_,res){
    try{
        const notes = await Note.find().sort({createdAt: 1});
        res.status(200).json(notes)
    }catch(error){
        res.status(500).json({message:"Internal server error"})
        console.error("Error in getAllNotes controller",error);
    }
}

export async function getNoteById(req,res){
    try {
        const note = await Note.findById(req.params.id);
        if (!note) return res.status(404).json({message:"Note not found"})
            res.status(200).json(note)
    } catch (error) {
         res.status(500).json({message:"Internal server error"})
        console.error("Error in getNoteById controller",error);
    }
}

export async function createNotes(req,res){
   try{
        const {title,Content} = req.body;
        const note =new Note({title,Content});
        const savednote = await note.save();
        res.status(201).json(savednote);
    }catch(error){
        res.status(500).json({message:"Internal server error"})
        console.error("Error in createNotes controller",error);
    }
}

export async function updateNotes(req,res){
    try {
        const {title,Content} = req.body
        const updatednote = await Note.findByIdAndUpdate(req.params.id,{title,Content},{
            new:true,
        });
        if(!updatednote) return res.status(404).json({message:"Note not found"})
        res.status(200).json(updatednote)
    } catch (error) {
        res.status(500).json({message:"Internal server error"})
        console.error("Error in updateNotes controller",error);
    }
}

export async function deleteNotes(req,res){
     try {
        const deletenote = await Note.findByIdAndDelete(req.params.id)
        if(!deletenote) return res.status(404).json({message:"Note not found"})
            res.status(200).json({message:"Note deleted Successfully"})
     } catch (error) {
         res.status(500).json({message:"Internal server error"})
        console.error("Error in deleteNotes controller",error);
     }
}