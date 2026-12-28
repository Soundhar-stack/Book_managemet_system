import { JsonController, Get, Post, Body, Put, Param, Delete, Res } from "routing-controllers";
import type { Response } from "express";
import { CartService } from "../services/cartServices.js";

@JsonController("/api")
export class CartController {
    private cartService = new CartService();

    @Get("/cart")
    async fetchCart(@Res() res: Response) {
        try {
            const cart = await this.cartService.fetchCartItems();
            return res.status(200).json(cart);
        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    }

    @Post("/cart/items")
    async newToCart(@Body() body: { bookId: number; quantity: number }) {
        try {
            const cartItem = await this.cartService.addCartItem(body.bookId, body.quantity);
            return cartItem;
        } catch (error: any) {
            return error.message;
        }
    }

    @Put("/cart/items/:id")
    async updateCartItem(@Body() body: { quantity: number }, @Param("id") cartItemId: number) {
        try {
            const updatedCartItem = await this.cartService.updateCartItem(cartItemId, body.quantity);
            return updatedCartItem;
        } catch (error: any) {
            return error.message;
        }
    }

    @Delete("/cart/items/:id")
    async deleteCartItem(@Param("id") cartItemId: number) {
        try {
            const deletedCartItem = await this.cartService.removeCartItem(cartItemId);
            return deletedCartItem;
        } catch (error: any) {
            return error.message;
        }
    }

    @Delete("/cart")
    async clearCart() {
        try {
            const clearedCart = await this.cartService.clearCartItems();
            return clearedCart;
        } catch (error: any) {
            return error.message;
        }
    }
}