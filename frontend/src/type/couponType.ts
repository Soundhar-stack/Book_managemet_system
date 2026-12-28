export interface Coupon {
    coupon_id: number;
    code: string;
    discount_type: "percentage" | "fixed" | string;
    discount_value: number | string;
    status: boolean;
}

export interface ApplyCouponResponse {
    message: string;
    coupon: Coupon;
}
