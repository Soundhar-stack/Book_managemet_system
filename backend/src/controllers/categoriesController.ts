import { JsonController, Get, Delete, Param, Post, Body, Res } from "routing-controllers";
import type { Response } from "express";
import { CategoryService } from "../services/categoriesService.js";

@JsonController("/api")
export class CategoriesController {
    private categoryService = new CategoryService();

    @Get("/categories")
    async getCategories(@Res() res: Response) {
        try {
            const categories = await this.categoryService.fetchAllCategories();
            return res.status(200).json(categories);
        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    }

    @Delete("/categories/:id")
    async deleteCategory(@Param("id") categoryId: number, @Res() res: Response) {
        try {
            const deletedCategory = await this.categoryService.removeCategory(categoryId);
            return res.status(200).json(deletedCategory);
        } catch (error: any) {
            return res.status(400).json({ message: error.message });
        }
    }

    @Post("/categories")
    async createCategory(@Body() body: { name: string }, @Res() res: Response) {
        try {
            const category = await this.categoryService.addCategory(body.name);
            return res.status(201).json(category);
        } catch (error: any) {
            return res.status(400).json({ message: error.message });
        }
    }
}