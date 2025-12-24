import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import authRouter from "./routes/authRoute.js"
import connectDB from "./config/db.js"

dotenv.config()
const app = express()

connectDB()

app.use(cors())
app.use(express.json())

const port = process.env.PORT

app.use("/api/auth", authRouter)

app.get("/", (req, res) => {
    res.send("API Working")
})

app.listen(port, () => {
    console.log("API Working")
})