// mongodb connection
import mongoose, { connect } from "mongoose";

const connectDB = async () =>{
    mongoose.connection.on('connected',() => {
        console.log("Mongodb Connected".bgCyan.black.bold)
    })
    await mongoose.connect(`${process.env.MONGODB}/e-commerce`)
}
export default connectDB