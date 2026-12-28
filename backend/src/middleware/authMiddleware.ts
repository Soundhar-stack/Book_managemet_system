import type{ Request,Response,NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const authMiddleware=(req:Request,res:Response,next:NextFunction)=>{
    try{
    const authHeader=req.headers.authorization;
    if(!authHeader){
        return res.status(401).json({ message: "Token is required" });
    }
    const token=authHeader.split(" ")[1];
    if(!token){
        return res.status(401).json({ message: "Token is required" });
    }
   
        const decode=jwt.verify(token,process.env.JWT_SECRET as string);
        (req as any).user=decode;
        next();
}
catch(error){
    return res.status(401).json({ message: "Invalid token" });
}
}