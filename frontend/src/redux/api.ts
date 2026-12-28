import { createApi,fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../api/axios";
interface OrderResponse {
    order: any[];
    totalBooks: number;
    totalPages: number;
    page: number;
    limit: number;
}
export const orderApi=createApi({
    reducerPath:"orderApi",
    baseQuery:fetchBaseQuery({
        baseUrl: API_BASE_URL,
    }),
     tagTypes: ["Orders"],
    keepUnusedDataFor: 60,
     refetchOnReconnect: true,
     refetchOnMountOrArgChange: true,
     refetchOnFocus:true,
     endpoints: (builder) => ({
       getorder: builder.query<OrderResponse, { page: number; limit: number }>({query: ({ page, limit }) =>`/orders?page=${page}&limit=${limit}`, 
    providesTags: ["Orders"],
}),

      createorder:builder.mutation<any,{total_amount: number;discount_amount: number;final_amount: number;coupon_code?: string | null;}>({
        query:(data)=>({
              url: "/orders",
                method: "POST",
                body: data}),
                invalidatesTags: ["Orders"],
      }),
      createorderItem:builder.mutation<any,{ order_id: number;book_id: number;quantity: number;price: number;}>({
        query:(data)=>({
            url:"/orders/items",
            method:"POST",
            body:data}),
            invalidatesTags: ["Orders"],
      })
        }),
})


export const {useGetorderQuery,useCreateorderItemMutation,useCreateorderMutation} = orderApi;


