import { pool } from "../config/db.js";

export class CategoryRepository {
    async getAllCategories() {
        try{
        const result = await pool.query(`SELECT * FROM categories`);
        return result.rows;
         }
        catch(err:any){
            return err?.message
        }
    }

    async deleteCategory(categoryId: number) {
        try{
        const result = await pool.query(`DELETE FROM categories WHERE category_id=$1 RETURNING *`, [categoryId]);
        return result.rows[0];
         }
        catch(err:any){
            return err?.message
        }
    }

    async createCategory(name: string) {
        try{
        const result = await pool.query(`INSERT INTO categories(name) VALUES($1) RETURNING *`, [name]);
        return result.rows[0];
         }
        catch(err:any){
            return err?.message
        }
    }

    async categoryExists(categoryId: number) {
        try{
        const result = await pool.query(`SELECT category_id FROM categories WHERE category_id=$1`, [categoryId]);
        return result.rows.length > 0;
         }
        catch(err:any){
            return err?.message
        }
    }
}
