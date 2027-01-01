

import express from 'express';
import globalErrorHandler from './middlewares/globalErrorHandler.js';
import noteRoute from './notes/noteRouter.js';

const app = express();
app.get('/', (req,res)=>{
    return res.json({
        message: "this is the testing of get request"
    })
})
app.use("/api/notes", noteRoute);
// need to register function
// app.use(express.static("./src/uploads/")); // to get access of this folder
app.use(globalErrorHandler);
console.log("this is still app.ts file is running");
export default app;