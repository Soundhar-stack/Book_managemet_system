import { OrderRepository } from "../repositories/orderrepositories.js";
import type{ CreateOrderData,CreateOrderItemData } from '../types/orderDto.js';

export class OrderService {
    private orderRepository = new OrderRepository();

    async createOrder(data: CreateOrderData) {
        try{
        return await this.orderRepository.createOrder(data);
        }
        catch(err){
            console.log(err)
        }
    }
    async createOrderItem(data: CreateOrderItemData) {
        try{
        return await this.orderRepository.createOrderItem(data);
        }
        catch(err){
            console.log(err)
        }
    }

    async getOrders(page:number,limit:number) {
        try{
        return await this.orderRepository.getOrders(page,limit);
        }
        catch(err){
            console.log(err)
        }
    }

    // async getOrders() {
    //     try{
    //     return await this.orderRepository.getOrders();
    //     }
    //     catch(err){
    //         console.log(err)
    //     }
    // }
   
}