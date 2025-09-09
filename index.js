
import express from 'express'
import connectDB from './db/dbconnection.js'
import { v2 as cloudinary } from "cloudinary"

import dotenv from 'dotenv'
import userRoutes from './routes/user.js'
import productRoutes from './routes/product.js'
import cartRoutes from './routes/cart.js'
import addressRoutes from './routes/address.js'
import cors from 'cors'

import orderRoutes from './routes/order.js'
dotenv.config()
const app = express();



app.use(express.json())

app.use(cors())

 cloudinary.config({ 
 cloud_name:process.env.CLOUD_NAME, 
 api_key:process.env. CLOUD_API_KEY, 
 api_secret:process.env.API_SECRET_KEY 
 // Click 'View API Keys' above to copy your API secret
}); 
const PORT =process.env.port

app.use("/api", userRoutes);
app.use("/api", productRoutes);
app.use("/api", cartRoutes);
app.use("/api", orderRoutes);
app.use("/api", addressRoutes);

connectDB().then(()=>{
  app.listen(PORT,()=>{
   console.log(`surver is running at port:${PORT}`)    
  })
})










