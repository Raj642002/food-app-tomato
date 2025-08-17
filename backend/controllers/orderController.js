 // // import items from "razorpay/dist/types/items.js";
 // import dotenv from "dotenv"
 // dotenv.config();
 // import orderModel from "../models/orderModel.js";
 //import userModel from "../models/userModel.js";
 //import Razorpay from 'razorpay';
 //
 //const razorpay = new Razorpay({
 //  key_id: process.env.RAZORPAY_KEY_ID,
 //  key_secret: process.env.RAZORPAY_KEY_SECRET
 //});
 ////placing user order for frontend
 //const placeOrder = async (req, res) => {
 //  const frontend_url = "http://localhost:5173";
 //
 //  try {
 //    // Extract values from request body
 //   const { userId, items, amount, address } = req.body;
 //
 //    if (!userId || !items || !amount || !address) {
 //      return res.status(400).json({ success: false, message: "Missing required fields" });
 //    }
 //
 //    // Create new order in DB
 //    const newOrder = new orderModel({
 //      userId,
 //      items,
 //      amount,
 //      address,
 //      paymentStatus: "pending"
 //    });
 //
 //    await newOrder.save();
 //
 //    // Optionally update user (if you have such logic)
 //    await userModel.findByIdAndUpdate(userId, { currentDate: {} });
 //
 //    // Create Razorpay order
 //    const options = {
 //      amount: amount * 100, // convert INR to paise
 //      currency: "INR",
 //      receipt: newOrder._id.toString()
 //    };
 //
 //    const razorpayOrder = await razorpay.orders.create(options);
 //
 //    // Send response
 //    res.json({
 //      success: true,
 //
 //      razorpayOrderId: razorpayOrder.id,
 //      orderId: newOrder._id, // <-- Your DB order ID
 //      amount,
 //      currency: "INR",
 //      key: process.env.RAZORPAY_KEY_ID
 //    });
 //  } catch (error) {
 //    console.error("Error placing order:", error);
 //    res.status(500).json({ success: false, message: "Error placing order" });
 //  }
 //};
 //
 //export { placeOrder };
 // new code
 import dotenv from "dotenv";
dotenv.config();

import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Place an order
const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    if (!userId || !items || !amount || !address) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    // Save order to DB
    const newOrder = new orderModel({
      userId,
      items,
      amount,
      address,
      paymentStatus: "pending"
    });

    await newOrder.save();

    // Optional: update user's last order timestamp
    await userModel.findByIdAndUpdate(userId, { lastOrder: new Date() });

    // Create Razorpay order
    const options = {
      amount: amount * 100, // in paise
      currency: "INR",
      receipt: newOrder._id.toString()
    };

    const razorpayOrder = await razorpay.orders.create(options);

    res.json({
      success: true,
      razorpayOrderId: razorpayOrder.id,
      orderId: newOrder._id,
      amount,
      currency: "INR",
      key: process.env.RAZORPAY_KEY_ID
    });

  } catch (error) {
    console.error("Error placing order:", error);
    res.status(500).json({ success: false, message: "Error placing order" });
  }
};

// Get order by ID
const getOrderById = async (req, res) => {
  try {
    const order = await orderModel.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error("Error fetching order:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export { placeOrder, getOrderById };
