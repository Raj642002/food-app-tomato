import dotenv from "dotenv"
dotenv.config();
import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"
import userRouter from "./routes/userRoute.js"
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";




//app config
const app=express()
const port=process.env.PORT || 4000;


// middleware
app.use(express.json())
app.use(cors())
// app.use(cors({
//   origin: [
//     "http://localhost:5173",                 // local dev
//     "https://food-app-tomato-phi.vercel.app"       // deployed frontend on Vercel
//   ],
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true
// }));

//app.options("/*", cors());


//db connection
connectDB();



// api endpoints
app.use("/api/food",foodRouter)
 app.use("/images",express.static('uploads'))
 app.use("/api/user",userRouter)
 app.use("/api/cart",cartRouter)
 app.use("/api/order",orderRouter)

app.get("/",(req,res)=>{
   res.send("Api working");
})

app.listen(port,()=>{
     console.log(`Server Started on ${port}`)
})
//mongodb+srv://ravishkumar11391:ravishkumar@cluster01.3mpu78h.mongodb.net/?