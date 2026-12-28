export interface CartItem {
    cart_item_id: number;
    book_id: number;
    title: string;
    price: number;
    stock: number;
    quantity: number;
    subtotal: number;
}