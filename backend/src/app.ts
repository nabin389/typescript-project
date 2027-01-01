

import express from 'express';
import globalErrorHandler from './middlewares/globalErrorHandler.js';
import noteRoute from './notes/noteRouter.js';

const app = express();

app.use("/api/notes", noteRoute);
// need to register function
app.use(globalErrorHandler);

export default app;