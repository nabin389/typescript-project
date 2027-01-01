

import express from 'express';
import globalErrorHandler from './middlewares/globalErrorHandler.js';
import noteRoute from './notes/noteRouter.js';

const app = express();
console.log("this is app.ts file");
app.use("/api/notes", noteRoute);
// need to register function
app.use(globalErrorHandler);
console.log("this is still app.ts file is running");
export default app;