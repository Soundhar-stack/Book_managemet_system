import { pool } from "../config/db.js";

export class AuthRepository {
    async findUserByEmail(email: string) {
        try{
        const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);
        return result.rows[0];
        }
        catch(err:any){
            return err?.message
        }
    }
}