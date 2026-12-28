import { pool } from "../config/db.js";

export class AuthorRepository {
    async getAllAuthors() {
        try{
        const result = await pool.query(`SELECT * FROM authors`);
        return result.rows;
        }
        catch(err:any){
            return err?.message
        }
    }

    async deleteAuthor(authorId: number) {
        try{
        const result = await pool.query(`DELETE FROM authors WHERE author_id=$1 RETURNING *`, [authorId]);
        return result.rows[0];
        }
        catch(err:any){
            return err?.message
        }
    }

    async createAuthor(name: string) {
        try{
        const result = await pool.query(`INSERT INTO authors(name) VALUES($1) RETURNING *`, [name]);
        return result.rows[0];
        }
        catch(err:any){
            return err?.message
        }
    }

    async authorExists(authorId: number) {
        try{
        const result = await pool.query(`SELECT author_id FROM authors WHERE author_id=$1`, [authorId]);
        return result.rows.length > 0;
        }
        catch(err:any){
            return err?.message
        }
    }
}
