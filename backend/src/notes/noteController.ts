// crud operation 
import type { NextFunction, Request, Response } from "express"
import noteModel from "./noteModel.js";
import envConfig from "../config/config.js";
import createHttpError from "http-errors";
import { create } from "node:domain";
import { runInNewContext } from "node:vm";


const createNote = async(req:Request, res:Response, next:NextFunction)=>{
    try{
         const file = req.file  ? `${envConfig.backendUrl}/${req.file.filename}`:"https://imgs.search.brave.com/ldYRMIg7967rzjaSEcai5DImNJInIDm5YbW3yId-4kk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzAv/MzY5Lzg0Ny9zbWFs/bC9tYW4tY2VsZWJy/YXRlcy1zdWNjZXNz/LW9uLW1vdW50YWlu/dG9wLWF0LXN1bnNl/dC1waG90by5qcGc";
    const {title, subtitle, description} = req.body;
    if(!title || !subtitle || !description){
        res.status(400).json({
            message: "Please provide title, subtitle and description"
        })
        return;
    }

    

    noteModel.create({
        title,
        subtitle,
        description,
        file
    })

    res.status(201).json({
        message: "Note created successfully!"
    })
    

    } catch(error){
        console.log("error has occured");
       return next(createHttpError(500,"Error while creating"))

    }
   
}

const listNotes = async(req:Request, res:Response, next:NextFunction)=>{
    try{
        const notes = await noteModel.find();
        return res.status(200).json({
            message:"Notes fetched",
            data: notes
        })
    } catch(error){
        return next(createHttpError(500, "Error while fetching..."))
    }
}

const listNote = async(req:Request, res:Response, next:NextFunction)=>{
    try{
        const {id} = req.params;
        const notes = await noteModel.findById(id);
        if(!notes){
            return next(createHttpError(400, "Note not find with the id"))
        }
        return res.status(200).json({
            message:"Note fetched",
            data: notes
        })
    } catch(error){
        return next(createHttpError(500, "Error while fetching..."))
    }
}



const deleteNote = async(req:Request, res:Response, next:NextFunction)=>{
    try{
        const {id} = req.params;
        const existingNote = await noteModel.findByIdAndDelete(id);
        if(existingNote){
            return res.json({
                message:"Note deletes",
                data:existingNote
            })
        }
        return res.json({
            message:"Error while deleting notes..."
        })

    } catch(error){
        return next(createHttpError(500, "Error while deleting..."));
    }
}


export {createNote, listNotes, listNote, deleteNote}