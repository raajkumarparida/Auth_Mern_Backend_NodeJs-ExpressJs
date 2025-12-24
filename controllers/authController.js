import User from "../models/userModel.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const register = async (req, res) => {

    const {name, email, password} = req.body

    if (!name || !email || !password) {
            return res.status(500).json({
                success: false,
                message: "You need to add all things"
            })
        }

    try {

        const existingUser = await User.findOne({email})

        if (existingUser) {
            return res.status(500).json({
                success: false,
                message: "User already exists"
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const user = await User.create({name, email, password: hashedPassword})

        return res.status(200).json({
            success: true,
            message: "User Registered Successfully",
            data: user
        })


    } catch (error) {

        return res.status(500).json({
            success: false,
            message: `User not Registered due to ${error}`
        })
        
    }
}

export const login = async (req, res) => {

    const {email, password} = req.body

    try {
        
        const user = await User.findOne({email})

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "user not found"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid Password"
            })
        }

        const id = user._id
        const JWT = process.env.JWT_SECRET_KEY
        const JWT_EXPIRE = process.env.JWT_EXPIRE_TIME

        const token = jwt.sign({id}, JWT, {expiresIn: JWT_EXPIRE})

        return res.status(200).json({
            success: true,
            message: "User login Successfully",
            token,
            data: user
        })
    } catch (error) {
        
        return res.status(400).json({
            success: false,
            message: `Login not successfully due to ${error}`
        })
    }
}

export const home = async (req, res) => {
    return res.status(200).json({
        success: true,
        message: `Welcome to home ${req.user.name}`
    })
}