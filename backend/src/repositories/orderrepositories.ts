import {pool} from "../config/db.js";
import type{ CreateOrderData,CreateOrderItemData } from '../types/orderDto.js';

export class OrderRepository {
    async createOrder(data: CreateOrderData) {
        try{
        const query = `INSERT INTO orders (total_amount,discount_amount,final_amount,coupon_code) VALUES ($1, $2, $3, $4) RETURNING *;`;
        const values = [data.total_amount,data.discount_amount,data.final_amount,data.coupon_code ?? null];
        const result = await pool.query(query, values);
        return result.rows[0];
        }
        catch(err:any){
            console.log(err)
        }
    }
    async createOrderItem(data: CreateOrderItemData) {
        try{
        const query = `INSERT INTO order_items (order_id,book_id,quantity,price) VALUES ($1, $2, $3, $4) RETURNING *; `;
        const values = [data.order_id, data.book_id,data.quantity,data.price];
        const result = await pool.query(query, values);
        return result.rows[0];
        }
        catch(err:any){
            console.log(err)
        }
    }

   async getOrders(page:number,limit:number) {
  try {
     const offset = (page - 1) * limit;
    const result =await pool.query( ` SELECT   o.order_id, o.total_amount, o.discount_amount, o.final_amount, o.coupon_code, o.created_at, oi.order_item_id, 
        oi.book_id, oi.quantity, oi.price,  b.title, b.image_Url,  a.author_id, a.name AS author,c.category_id,c.name AS category
      FROM orders o
      JOIN order_items oi ON o.order_id = oi.order_id
      JOIN books b ON oi.book_id = b.book_id
      JOIN authors a ON b.author_id = a.author_id
      JOIN categories c ON b.category_id=c.category_id
      ORDER BY  o.created_at DESC LIMIT $1 OFFSET $2`,[limit,offset]);
     const countResult = await pool.query(`SELECT COUNT(*) AS total FROM order_items`);
        const totalBooks = Number(countResult.rows[0]?.total || 0);
        const totalPages = Math.max(1, Math.ceil(totalBooks / limit));
   
        return {
            order: result.rows,
            totalBooks,
            totalPages,
            page: page,
            limit: limit,
        };
  } catch (err: any) {
    console.error("Error fetching orders:", err);
    throw err; 
  }
}


// async getOrders() {
//   try {
//     const result =await pool.query( ` SELECT   o.order_id, o.total_amount, o.discount_amount, o.final_amount, o.coupon_code, o.created_at, oi.order_item_id, 
//         oi.book_id, oi.quantity, oi.price,  b.title, b.image_Url,  a.author_id, a.name AS author,c.category_id,c.name AS category
//       FROM orders o
//       JOIN order_items oi ON o.order_id = oi.order_id
//       JOIN books b ON oi.book_id = b.book_id
//       JOIN authors a ON b.author_id = a.author_id
//       JOIN categories c ON b.category_id=c.category_id
//       ORDER BY o.created_at `);
   
//         return result.rows
//   } catch (err: any) {
//     console.error("Error fetching orders:", err);
//     throw err; 
//   }
// }


}