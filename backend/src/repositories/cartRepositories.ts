import { pool } from "../config/db.js";

export class CartRepository {
    async getCart() {
        try{
        const result = await pool.query(`SELECT c.cart_item_id,b.book_id,b.title,b.price,b.stock,
            c.quantity,(b.price*c.quantity) as total_price FROM cart_items c
            JOIN books b ON c.book_id=b.book_id where c.cart_id=1`);
        return result.rows;
         }
        catch(err:any){
            return err?.message
        }
    }

    async addToCart(bookId: number, quantity: number) {
        try{
        const result = await pool.query(`INSERT INTO cart_items(cart_id,book_id,quantity) VALUES(1,$1,$2) RETURNING *`, [bookId, quantity]);
        return result.rows[0];
         }
        catch(err:any){
            return err?.message
        }
    }

    async cartItemByBookId(bookId: number) {
        try{
        const result = await pool.query(`SELECT * FROM cart_items WHERE book_id=$1 AND cart_id=1`, [bookId]);
        return result.rows[0];
         }
        catch(err:any){
            return err?.message
        }
    }

    async updateCartQuantity(cartItemId: number, quantity: number) {
        try{
        const result = await pool.query(`UPDATE cart_items SET quantity=$2 WHERE cart_item_id=$1 RETURNING *`, [cartItemId, quantity]);
        return result.rows[0];
         }
        catch(err:any){
            return err?.message
        }
    }

    async getCartItemById(cartItemId: number) {
        try{
        const result = await pool.query(`SELECT * FROM cart_items WHERE cart_item_id=$1`, [cartItemId]);
        return result.rows[0];
         }
        catch(err:any){
            return err?.message
        }
    }

    async deleteCartItem(cartItemId: number) {
        try{
        const result = await pool.query(`DELETE FROM cart_items WHERE cart_item_id=$1 RETURNING *`, [cartItemId]);
        return result.rows[0];
         }
        catch(err:any){
            return err?.message
        }
    }

    async clearCart() {
        try{
        const result = await pool.query(`DELETE FROM cart_items WHERE cart_id=1`);
        return result.rowCount;
         }
        catch(err:any){
            return err?.message
        }
    }
}