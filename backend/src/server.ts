import "reflect-metadata";
import { app } from "./app.js";
import { pool } from "./config/db.js";
import dotenv from "dotenv";
dotenv.config()

const port=process.env.PORT
async function startServer() {
    try {
       await pool.query("SELECT NOW()");
        console.log("pg connected")
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        console.error("Error starting server:", error);
    }   
}
startServer()