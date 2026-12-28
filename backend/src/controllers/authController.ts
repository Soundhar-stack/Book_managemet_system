import { JsonController, Post, Body, Res } from "routing-controllers";
import type { Response } from "express";
import { AuthService } from "../services/authService.js";

@JsonController("/api")
export class AuthController {
    private authService = new AuthService();

    @Post("/login")
    async login(@Body() body: { email: string; password: string }, @Res() res: Response) {
        try {
            const user = await this.authService.loginUser(body.email, body.password);
            return res.status(200).json(user);
        } catch (error: any) {
            return res.status(401).json({ message: error.message || "Login failed" });
        }
    }
}