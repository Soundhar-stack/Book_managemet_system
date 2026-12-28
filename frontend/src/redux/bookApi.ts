import { createApi,fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const bookApi=createApi({
  reducerPath:"bookApi",
  baseQuery:fetchBaseQuery({baseUrl:"http://localhost:5000/api"}),
  endpoints:((builder)=>({
    getBook:builder.query<any[],void>({query:()=>'books'})
  }))
})

export const{useGetBookQuery}=bookApi