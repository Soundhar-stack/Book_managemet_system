import {coponRepo} from "../repositories/couponRepositories.js"

export class coponservice{
    private coponRepos=new coponRepo()
async applyCoupon(code: string)  {
    const coupon = await this.coponRepos.getCouponByCode(code);
    if (!coupon) {
        throw new Error("Invalid coupon");
    }

    if (!coupon.status) {
        throw new Error("This coupon has already been used");
    }

   await this.coponRepos.useCoupon( coupon.coupon_id );
    return coupon;
};
}