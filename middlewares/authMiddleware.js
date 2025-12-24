import jwt from "jsonwebtoken"
import User from "../models/userModel.js"

const protect = async (req, res, next) => {
    let token

    if (req.headers.authorization && 
        req.headers.authorization.startsWith("Bearer ")
    ) {
        try {
            token = req.headers.authorization.split(" ")[1]

            const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)

            req.user = await User.findById(decoded.id).select("-password")

            next()
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: "Not Aurh token"
            })
        }
    }

    if (!token) {
        return res.status(400).json({
            success: false,
            message: "Not Auth Token"
        })
    }
}

export default protect