import express from "express";
import cors from "cors";
import { useExpressServer } from "routing-controllers";
import { BookController } from "./controllers/bookControllers.js";
import { AuthorController } from "./controllers/authorController.js";
import { CategoriesController } from "./controllers/categoriesController.js";
import { CartController } from "./controllers/cartControllers.js";
import { AuthController } from "./controllers/authController.js";
import { coponController } from "./controllers/coponController.js";
import { OrderController } from "./controllers/orderController.js";
export const app = express();
app.use(cors())
useExpressServer(app,{
    controllers:[BookController,AuthorController,CategoriesController,CartController,AuthController,coponController,OrderController],
    validation:true
})