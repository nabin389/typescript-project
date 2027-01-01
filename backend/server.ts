import app from "./src/app.js";
import envConfig from "./src/config/config.js";
import connectToDatabase from "./src/config/db.js";
console.log("1 part of server.ts")
const startServer = async()=>{
    await connectToDatabase();
    const port = envConfig.port || 3000;
    app.listen(port, ()=>{
        console.log("server has started at port 3000")
    })
}  
console.log("2 part of server.ts file")
startServer();
 


