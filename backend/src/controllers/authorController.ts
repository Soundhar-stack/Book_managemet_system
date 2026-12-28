import { JsonController, Get, Delete, Param, Post, QueryParam, Body, Res } from "routing-controllers";
import type { Response } from "express";
import { AuthorService } from "../services/authorService.js";

@JsonController("/api")
export class AuthorController {
    private authorService = new AuthorService();

    @Get("/authors")
    async getAuthors(@QueryParam("search") search?: string) {
        try {
            const authors = await this.authorService.fetchAllAuthors();
            return authors;
        } catch (error: any) {
            return error.message;
        }
    }

    @Delete("/authors/:id")
    async deleteAuthor(@Param("id") authorId: number, @Res() res: Response) {
        try {
            const deletedAuthor = await this.authorService.removeAuthor(authorId);
            return res.status(200).json(deletedAuthor);
        } catch (error: any) {
            return res.status(400).json({ message: error.message });
        }
    }

    @Post("/authors")
    async createAuthor(@Body() body: { name: string }, @Res() res: Response) {
        try {
            const author = await this.authorService.addAuthor(body.name);
            return res.status(201).json(author);
        } catch (error: any) {
            return res.status(400).json({ message: error.message });
        }
    }
}