export interface CreateOrderData {
    total_amount: number;
    discount_amount: number;
    final_amount: number;
    coupon_code?: string | null;
}

export interface CreateOrderItemData {
    order_id: number;
    book_id: number;
    quantity: number;
    price: number;
}