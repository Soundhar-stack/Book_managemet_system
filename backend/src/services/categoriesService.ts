import { CategoryRepository } from "../repositories/categoriesRepositories.js";

export class CategoryService {
    private categoryRepository = new CategoryRepository();

    async fetchAllCategories() {
        try {
            const categories = await this.categoryRepository.getAllCategories(); 
            return categories;
        } catch (error) {   
            console.error("Error fetching categories:", error);
            throw new Error("Failed to fetch categories");
        }
    }

    async removeCategory(categoryId: number) {       
        try {
            const deletedCategory = await this.categoryRepository.deleteCategory(categoryId);
            if (!deletedCategory) {
                throw new Error("Category not found");
            }
            return deletedCategory;
        } catch (error) {
            console.error("Error removing category:", error);
            throw new Error("Failed to remove category");
        }
    }

    async addCategory(name: string) {
        try {
            const category = await this.categoryRepository.createCategory(name);
            return category;
        } catch (error) {
            console.error("Error creating category:", error);
            throw new Error("Failed to create category");
        }   
    }
}