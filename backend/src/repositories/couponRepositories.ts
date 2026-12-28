import { pool } from "../config/db.js";


export class coponRepo{
     async getCouponByCode(code: string)  {
      try{
    const result = await pool.query(`SELECT * FROM coupons WHERE UPPER(code) = UPPER(TRIM($1))`, [code]);
    return result.rows[0];
      }
      catch(err:any){
        console.log(err)
      }
}
  async  useCoupon(couponId: number){
    try{
    const result = await pool.query(`UPDATE coupons SET status = FALSE  WHERE coupon_id = $1 RETURNING *`, [couponId]);
    return result.rows[0];
    }
    catch(err){
      console.log(err)
    }
};
}