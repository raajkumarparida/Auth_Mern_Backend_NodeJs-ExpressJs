import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("DB is Connected")
    } catch (error) {
        console.log("DB is not connected")
        console.error(error.message)
        process.exit(1)
    }
}

export default connectDB