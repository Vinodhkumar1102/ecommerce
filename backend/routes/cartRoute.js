import express from 'express'
import { addToCart, getUserCart, updateCart } from '../controllers/cartController.js'
import authUser from '../middleware/auth.js'


const Cartrouter = express.Router()

Cartrouter.post('/get',authUser,getUserCart )
Cartrouter.post('/add',authUser,addToCart )
Cartrouter.post('/update',authUser,updateCart )

export default Cartrouter