import { JsonController, Get, Post, Body, QueryParam, Res } from "routing-controllers";
import type { Response } from "express";
import type { CreateOrderData, CreateOrderItemData } from "../types/orderDto.js";
import { OrderService } from "../services/orderservice.js";

@JsonController("/api")
export class OrderController {
    private orderService = new OrderService();

    @Post("/orders")
    async createOrder(@Body() data: CreateOrderData, @Res() res: Response) {
        try {
            const order = await this.orderService.createOrder(data);
            return res.status(201).json(order);
        } catch (error: any) {
            return res.status(500).json({ message: error.message || "Failed to create order" });
        }
    }

    @Post("/orders/items")
    async createOrderItem(@Body() data: CreateOrderItemData, @Res() res: Response) {
        try {
            const item = await this.orderService.createOrderItem(data);
            return res.status(201).json(item);
        } catch (error: any) {
            return res.status(500).json({ message: error.message || "Failed to create order item" });
        }
    }

    @Get("/orders")
    async getOrders(
        @Res() res: Response,
        @QueryParam("page") page?: number,
        @QueryParam("limit") limit?: number
    ) {
        try {
            const pp = Number(page || 1);
            const li = Number(limit || 3);
            const orders = await this.orderService.getOrders(pp, li);
            return res.status(200).json(orders);
        } catch (error: any) {
            return res.status(500).json({ message: error.message || "Failed to fetch orders" });
        }
    }
}