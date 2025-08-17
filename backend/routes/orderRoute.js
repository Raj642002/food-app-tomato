 //import express from "express"
 //import authMiddleware from "../middleware/auth.js"
 //import { placeOrder } from "../controllers/orderController.js"
 //
 //const orderRouter =express.Router();
 //
 // orderRouter.post("/place",authMiddleware,placeOrder);
 ////orderRouter.get("/:id", authMiddleware, getOrderById);
 //
 //export default orderRouter;
 // new code
 import express from "express";
import authMiddleware from "../middleware/auth.js";
import { placeOrder, getOrderById } from "../controllers/orderController.js";

const orderRouter = express.Router();

// Place order
orderRouter.post("/place", authMiddleware, placeOrder);

// Get order by ID
orderRouter.get("/:id", authMiddleware, getOrderById);

export default orderRouter;
