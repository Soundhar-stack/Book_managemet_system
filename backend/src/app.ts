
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
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Book Management API is running successfully 🚀"
    });
});

// Middleware
// Do NOT add app.use(express.json()) here — routing-controllers parses JSON bodies itself.
// Parsing twice throws "InternalServerError: stream is not readable" on POST/PUT routes.

app.use(cors({
    origin: ["http://localhost:5173", "https://book-managemet-system.vercel.app"],
    credentials: true,
}));

// Register controllers
useExpressServer(app, {
    controllers: [
        BookController,
        AuthorController,
        CategoriesController,
        CartController,
        AuthController,
        coponController,
        OrderController
    ],
    validation: true
});
