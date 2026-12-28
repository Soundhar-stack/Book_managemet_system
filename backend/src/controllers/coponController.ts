import { JsonController, Post, Body, Res } from "routing-controllers";
import { coponservice } from "../services/couponService.js";

@JsonController("/api")
export class CouponController {
    private coponService = new coponservice();

    @Post("/coupon/apply")
    async applyCoupon(
        @Body() body: { code: string },) {
        try {
            const coupon = await this.coponService.applyCoupon(body.code);
            return {coupon};
        } catch (error: any) {
           throw new Error(error?.message)
        }
    }
}
export const coponController = CouponController;
