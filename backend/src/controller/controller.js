import Note from "../models/Note.js"

export const getAllNote = async (req, res) => {
    try {
        const notes = await Note.find().sort({createdAt:-1});//sort is to ensure newest first
        res.status(200).json({ notes })
    }
    catch (err) {
        console.error('Error in getAllNote controller', err)
        res.status(500).json({ message: 'internal sever error' })
    }
}
 export const getNoteById=async(req,res)=> {
    try{
        const note=await Note.findById(req.params.id)
        if(!note)return res.status(404).json({message:"Note not found"});
        res.json(note)
    }
    catch(err){
         console.error('Error in getNotebyid', err)
        res.status(500).json({ message: 'internal sever error' })
    }
 }

export const postNote = async (req, res) => {

    try {
        const { title, content } = req.body
        const newNote = new Note({ title, content })
        const saveNote = await newNote.save()
        res.status(201).json(saveNote)
    }
    catch (err) {
        console.error('Error in creating notes', err)
        res.status(500).json({ message: 'internal sever error' })
    }

}

export const editNote = async (req, res) => {
    try {
        const { title, content } = req.body
        const updateNote = await Note.findByIdAndUpdate(req.params.id, { title, content }, { new: true })
        res.status(200).json({ message: "your post sucessfully updated" })
        if (!updateNote) return res.status(404).json({ message: '404 not found' })

    }
    catch (err) {
        console.error('error in editing note', err)
        res.status(404).json({ message: 'intenal server error' })
    }
}


export const deleteNote = async (req, res) => {
    try {

        const deleteNote = await Note.findByIdAndDelete(req.params.id)
        res.status(200).json({ message: "your post sucessfully deleted" })
        if (!deleteNote) return res.status(404).json({ message: "not found the delete note" })
    }
    catch (err) {
        console.error('Error in deleting notes', err)
        res.status(500).json({ message: 'delete note erorr' })
    }
}
