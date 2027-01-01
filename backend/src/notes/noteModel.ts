import mongoose from "mongoose";
import type { Note } from "./noteTypes.js";

const noteSchema = new mongoose.Schema<Note>({
    title:{
        type: String,
        required: true
    },
    subtitle: String,
    description: String,
    file: String
}, {timestamps: true})



export default mongoose.model<Note>("Note", noteSchema);