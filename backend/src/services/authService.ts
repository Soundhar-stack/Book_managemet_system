import bcrypt from "bcrypt";
import { AuthRepository } from "../repositories/authRepositories.js";
import { generateToken } from "../utils/jwt.js";

export class AuthService {
    private authRepository = new AuthRepository();

    async loginUser(email: string, password: string) {
        const user = await this.authRepository.findUserByEmail(email);
        if (!user) {
            throw new Error("User not found");
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error("Invalid password");
        }
        const token = generateToken(user.id);
        return { ...user, token };
    }
}