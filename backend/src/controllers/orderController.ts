import { JsonController, Get,Post, Body, Param,QueryParam} from "routing-controllers";
import type{ CreateOrderData,CreateOrderItemData } from '../types/orderDto.js';


import { OrderService,} from "../services/orderservice.js";
@JsonController("/api/orders")
export class OrderController {
    private orderService = new OrderService();
    
    @Post("/")
    async createOrder(@Body() data: CreateOrderData) {
        try {
            return await this.orderService.createOrder(data);
        } catch (error: any) {
            return { error: error.message || "Failed to create order" };
        }
    }

    @Post("/items")
    async createOrderItem(@Body() data: CreateOrderItemData) {
        try {
            return await this.orderService.createOrderItem(data);
        } catch (error: any) {
            return { error: error.message || "Failed to create order item" };
        }
    }

    @Get("/")
    async getOrders(@QueryParam("page") page?: number, @QueryParam("limit") limit?: number) {
        try {
             const pp=Number(page)
            const li=Number(limit)
            return await this.orderService.getOrders(pp,li);
        } catch (error: any) {
            return { error: error.message || "Failed to fetch orders" };
        }
    }
    //    @Get("/")
    // async getOrders() {
    //     try {
    //         return await this.orderService.getOrders();
    //     } catch (error: any) {
    //         return { error: error.message || "Failed to fetch orders" };
    //     }
    // }
}