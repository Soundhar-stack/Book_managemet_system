import { createApi,fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../api/axios";

export const bookApi=createApi({
  reducerPath:"bookApi",
  baseQuery:fetchBaseQuery({baseUrl: API_BASE_URL}),
  endpoints:((builder)=>({
    getBook:builder.query<any[],void>({query:()=>'books'})
  }))
})

export const{useGetBookQuery}=bookApi