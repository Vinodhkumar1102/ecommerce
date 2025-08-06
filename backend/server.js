import express from 'express'
import cors from 'cors'
import 'dotenv/config';
import colors from 'colors'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productrouter from './routes/productRoute.js'
import Cartrouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';

// app config
const app = express()
const port = process.env.PORT || 5000
connectDB()
connectCloudinary()

// middlewares
app.use(express.json())
app.use(cors())


// api end points
app.use('/api/user', userRouter)
app.use('/api/product',productrouter)
app.use('/api/cart',Cartrouter)
app.use('/api/order', orderRouter)
app.get('/', (req,res)=>{
    res.send("Api Working")
})

app.listen(port,()=>console.log(`Server Started on Port ${port}`.bgBlue.white.bold))