import express from 'express'
import { deleteNote, editNote, getAllNote, getNoteById, postNote } from '../controller/controller.js'

const router =express.Router()
router.get("/",getAllNote)
router.get("/:id",getNoteById)

router.post("/",postNote)

 router.patch("/:id",editNote)
 router.delete("/:id",deleteNote)
export default router
//Ufrq1pLdOuMTR9TN


//