import { CartRepository } from "../repositories/cartRepositories.js";
import { BookRepository } from "../repositories/bookrepositories.js";

export class CartService {
    private cartRepository = new CartRepository();
    private bookRepository = new BookRepository();

    async fetchCartItems() {
        try {
            const cartItems = await this.cartRepository.getCart();
            return cartItems;
        } catch (error) {
            console.error("Error fetching cart items:", error);
            throw new Error("Failed to fetch cart items");
        }
    }

    async addCartItem(bookId: number, quantity: number) {
        try {
            const book = await this.bookRepository.getBookById(bookId);
            if (!book) {
                throw new Error("Book not found");
            }
            if (quantity > book.stock) {
                throw new Error("not available");
            }

            const existingCartItem = await this.cartRepository.cartItemByBookId(bookId);
            if (existingCartItem) {
                const newQuantity = existingCartItem.quantity + quantity;
                if (newQuantity > book.stock) {
                    throw new Error("not available");
                }
                return await this.cartRepository.updateCartQuantity(existingCartItem.cart_item_id, newQuantity);
            }

            const cartItem = await this.cartRepository.addToCart(bookId, quantity);
            return cartItem;
        } catch (error) {
            console.error("Error adding item to cart:", error);
            throw new Error("Failed to add item to cart");
        }
    }

    async updateCartItem(cartItemId: number, quantity: number) {
        try {
            const cartItem = await this.cartRepository.getCartItemById(cartItemId);
            if (!cartItem) {
                throw new Error("cart item not found");
            }
            const book = await this.bookRepository.getBookById(cartItem.book_id);
            if (!book) {
                throw new Error("book not found");
            }
            if (quantity > book.stock) {
                throw new Error("not available");
            }
            return await this.cartRepository.updateCartQuantity(cartItemId, quantity);
        } catch (error) {
            console.error("Error updating cart item:", error);
            throw new Error("Failed to update cart item");
        }
    }

    async removeCartItem(cartItemId: number) {
        try {
            const cartItem = await this.cartRepository.getCartItemById(cartItemId);
            if (!cartItem) {
                throw new Error("cart item not found");
            }
            return await this.cartRepository.deleteCartItem(cartItemId);
        } catch (error) {
            console.error("Error removing cart item:", error);
            throw new Error("Failed to remove cart item");
        }
    }

    async clearCartItems() {
        try {
            return await this.cartRepository.clearCart();
        } catch (error) {
            console.error("Error clearing cart items:", error);
            throw new Error("Failed to clear cart items");
        }
    }
}