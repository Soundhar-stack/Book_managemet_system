import { AuthorRepository } from "../repositories/authorRepositories.js";

export class AuthorService {
    private authorRepository = new AuthorRepository();

    async fetchAllAuthors() {
        try {
            const authors = await this.authorRepository.getAllAuthors();
            return authors;
        } catch (error) {
            console.error("Error fetching authors:", error);
            throw new Error("Failed to fetch authors");
        }
    }

    async removeAuthor(authorId: number) {
        try {
            const deletedAuthor = await this.authorRepository.deleteAuthor(authorId);
            if (!deletedAuthor) {
                throw new Error("Author not found");
            }
            return deletedAuthor;
        } catch (error) {
            console.error("Error removing author:", error);
            throw new Error("Failed to remove author");
        }
    }

    async addAuthor(name: string) {
        try {
            const author = await this.authorRepository.createAuthor(name);
            return author;
        } catch (error) {
            console.error("Error creating author:", error);
            throw new Error("Failed to create author");
        }
    }
}