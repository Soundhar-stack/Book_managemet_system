import { BookRepository } from "../repositories/bookrepositories.js";

export class BookService {
    private bookRepository = new BookRepository();

    async fetchAllBooks(page:number,limit:number,search:string) {
        try {
            const books = await this.bookRepository.getAllBooks(page,limit,search);
            return books;
        } catch (error) {
            console.error("Error fetching books:", error);
            throw new Error("Failed to fetch books");
        }   
    }

    async fetchBookById(bookId: number) {
        try {
            const book = await this.bookRepository.getBookById(bookId);
            if (!book) {
                throw new Error("book not found");
            }
            return book;
        } catch (error) {
            console.error(`Error fetching book with ID ${bookId}:`, error);
            throw new Error("Failed to fetch book by ID");
        }
    }

    async newBook(title: string, isbn: string, authorId: number, categoryId: number, price: number, stock: number, imageUrl?: string) {
        try {
            const authorExistsResult = await this.bookRepository.authorExists(authorId);
            if (!authorExistsResult) {
                throw new Error("Author not found");
            }
            const categoryExistsResult = await this.bookRepository.categoryExists(categoryId);
            if (!categoryExistsResult) {
                throw new Error("Category not found");
            }
            const isbnExistsResult = await this.bookRepository.isbnExists(isbn);
            if (isbnExistsResult) {
                throw new Error("ISBN already exists");
            }
            const book = await this.bookRepository.createBook(title, isbn, authorId, categoryId, price, stock, imageUrl);
            return book;
        } catch (error: any) {
            console.error("Error creating book:", error);
            throw new Error(error.message || "Failed to create book");
        }
    }

    async changeBook(bookId: number, title: string, isbn: string, authorId: number, categoryId: number, price: number, stock: number, imageUrl?: string) {
        try {
            const book = await this.bookRepository.getBookById(bookId);
            if (!book) {
                throw new Error("Book not found");
            }
            const authorExistsResult = await this.bookRepository.authorExists(authorId);
            if (!authorExistsResult) {
                throw new Error("Author not found");
            }
            const categoryExistsResult = await this.bookRepository.categoryExists(categoryId);
            if (!categoryExistsResult) {
                throw new Error("Category not found");
            }
            const isbnExistsResult = await this.bookRepository.isbnExists(isbn);
            if (isbnExistsResult && book.isbn !== isbn) {
                throw new Error("ISBN already exists");
            }
            const updatedBook = await this.bookRepository.updateBook(bookId, title, isbn, authorId, categoryId, price, stock, imageUrl);
            return updatedBook;
        } catch (error: any) {
            console.error("Error updating book:", error);
            throw new Error(error.message || "Failed to update book");
        }
    }

    async changeStock(bookId:number,stock:number){
        try{
            const books=await this.bookRepository.updateStack(bookId,stock);
            return books;
        }
        catch(err:any){
            throw new Error(err?.message)
        }
    }






    async removeBook(bookId: number) {
        try {
            const book = await this.bookRepository.getBookById(bookId);
            if (!book) {
                throw new Error("Book not found");
            }
            const deletedBook = await this.bookRepository.deleteBook(bookId);
            return deletedBook;
        } catch (error: any) {
            console.error("Error deleting book:", error);
            throw new Error(error.message || "Failed to delete book");
        }
    }
}