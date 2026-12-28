export interface Book {
    book_id: number;
    title: string;
    isbn?: string;
    author: string;
    category: string;
     author_id?: number;
    category_id?: number;
    price: number;
    stock: number;
    image_url?: string;
    created_at: string;
    updated_at: string;
}

export interface CreateBookData {
    title: string;
    isbn: string;
    authorId: number;
    categoryId: number;
    price: number;
    stock: number;
    imageUrl?: string;
}


