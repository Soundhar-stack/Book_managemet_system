import { JsonController, Get, Param, Post, Body, Put, Delete, QueryParam, UseBefore, Res } from "routing-controllers";
import type { Response } from "express";
import { BookService } from "../services/bookService.js";
import type { BookDto } from "../types/bookDto.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

@JsonController("/api")
export class BookController {
    private bookService = new BookService();

    @Get("/books")
    async getBooks(
        @Res() res: Response,
        @QueryParam("page") page?: number,
        @QueryParam("limit") limit?: number,
        @QueryParam("search") search?: string
    ) {
        try {
            const pp = Number(page || 1);
            const li = Number(limit || 3);
            const searchText = search || "";
            const books = await this.bookService.fetchAllBooks(pp, li, searchText);
            return res.status(200).json(books);
        } catch (err: any) {
            return res.status(500).json({ message: err?.message || "Failed to fetch books" });
        }
    }

    @Get("/books/:id")
    async getBookById(@Param("id") id: number) {
        try {
            const book = await this.bookService.fetchBookById(id);
            return book;
        } catch (err: any) {
            return err.message;
        }
    }

    @Post("/books")
    @UseBefore(authMiddleware)
    async createBook(@Body() bookDto: BookDto) {
        try {
            const book = await this.bookService.newBook(
                bookDto.title,
                bookDto.isbn,
                bookDto.authorId,
                bookDto.categoryId,
                bookDto.price,
                bookDto.stock,
                bookDto.imageUrl
            );
            return book;
        } catch (err: any) {
            return err.message;
        }
    }

    @Put("/books/:id")
    @UseBefore(authMiddleware)
    async updateBook(@Param("id") id: number, @Body() bookDto: BookDto) {
        try {
            const book = await this.bookService.changeBook(id,bookDto.title, bookDto.isbn,bookDto.authorId,bookDto.categoryId,
            bookDto.price,bookDto.stock,bookDto.imageUrl);
            return book;
        } catch (err: any) {
            return err.message;
        }
    }

    @Put("/stock/:id")
    async updateestock(@Param("id") id:number,@Body() body:{stock:number}){
        try{
            const book=await this.bookService.changeStock(id,body.stock);
            return book
        }
        catch(err:any){
            throw new Error(err?.message)
        }
    }

    @Delete("/books/:id")
    @UseBefore(authMiddleware)
    async deleteBook(@Param("id") id: number) {
        try {
            const book = await this.bookService.removeBook(id);
            return book;
        } catch (err: any) {
            return err.message;
        }
    }
}