import express from "express"
import { addProduct, listProducts, removeProduct, singleProduct } from "../controllers/productController.js"
import upload from "../middleware/multer.js"
import adminAuth from "../middleware/adminAuth.js"

const productrouter = express.Router()

productrouter.post("/add",adminAuth,upload.fields([{name:'image1',maxCount:1}, {name:'image2',maxCount:1}, {name:'image3',maxCount:1}, {name:'image4',maxCount:1}]), addProduct)
// here admin.auth file not imported
productrouter.get("/list", listProducts)
productrouter.post("/remove", removeProduct)
productrouter.post("/single", singleProduct)

export default productrouter;