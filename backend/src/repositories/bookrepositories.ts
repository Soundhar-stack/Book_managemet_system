import { pool } from "../config/db.js";

export class BookRepository {
    async getAllBooks(page: number, limit: number,search:string) {
        const offset = (page - 1) * limit;
        const result = await pool.query(`SELECT b.book_id, b.title, a.name as author, c.name as category,
            b.price, b.stock, b.image_url, b.created_at, b.updated_at FROM books b
            JOIN authors a ON b.author_id = a.author_id
            JOIN categories c ON b.category_id = c.category_id    WHERE b.title ILIKE $1 OR a.name ILIKE $1 OR c.name ILIKE $1
            ORDER BY b.book_id LIMIT $2 OFFSET $3`, [`%${search}%`,limit, offset]);

        const countResult = await pool.query(`SELECT COUNT(*) AS total FROM books`);
        const totalBooks = Number(countResult.rows[0]?.total || 0);
        const totalPages = Math.max(1, Math.ceil(totalBooks / limit));

        return {
            books: result.rows,
            totalBooks,
            totalPages,
            page: page,
            limit: limit,
        };
    }

    async getBookById(bookId: number) {
        try{
        const result = await pool.query(`SELECT b.book_id,b.title,b.isbn,b.author_id,a.name AS author,b.category_id,
        c.name AS category,b.price,b.stock,b.image_url,b.created_at,b.updated_at FROM books b JOIN authors a
        ON b.author_id = a.author_id JOIN categories c ON b.category_id = c.category_id WHERE b.book_id = $1`, [bookId]);
        return result.rows[0];
         }
        catch(err:any){
            return err?.message
        }
    }

    async createBook(title: string, isbn: string, authorId: number, categoryId: number, price: number, stock: number, imageUrl?: string) {
        try{
        const result = await pool.query(`INSERT INTO books(title,isbn,author_id,category_id,price,stock,image_url) VALUES($1,$2,$3,$4,$5,$6,$7) 
            RETURNING *`, [title, isbn, authorId, categoryId, price, stock, imageUrl || null]);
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

    async categoryExists(categoryId: number) {
        try{
        const result = await pool.query(`SELECT category_id FROM categories WHERE category_id=$1`, [categoryId]);
        return result.rows.length > 0;
         }
        catch(err:any){
            return err?.message
        }
    }

    async isbnExists(isbn: string) {
        try{
        const result = await pool.query(`SELECT isbn FROM books WHERE isbn=$1`, [isbn]);
        return result.rows.length > 0;
         }
        catch(err:any){
            return err?.message
        }
    }

    async updateBook(bookId: number, title: string, isbn: string, authorId: number, categoryId: number, price: number, stock: number, imageUrl?: string) {
        try{
        const result = await pool.query(`UPDATE books SET title=$2,isbn=$3,author_id=$4,category_id=$5,price=$6,stock=$7,image_url=$8 WHERE book_id=$1 RETURNING *`,
            [bookId, title, isbn, authorId, categoryId, price, stock, imageUrl || null]);
        return result.rows[0];
         }
        catch(err:any){
            return err?.message
        }
    }

    async updateStack(bookId:number,stock:number){
        try{
            const result =await pool.query(`UPDATE books SET stock=$2 where book_id=$1 RETURNING *`, [bookId,stock])
            return result.rows[0];
        }
        catch(err:any){
            throw new Error(err?.message)
        }
    }

    async deleteBook(bookId: number) {
        try{
        const result = await pool.query(`DELETE FROM books WHERE book_id=$1 RETURNING *`, [bookId]);
        return result.rows[0];
         }
        catch(err:any){
            return err?.message
        }
    }
}