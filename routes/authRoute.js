import express from "express"
import { home, login, register } from "../controllers/authController.js"
import protect from "../middlewares/authMiddleware.js"

const router = express.Router()

router.post("/register", register)
router.post("/login", login)
router.get("/home", protect, home)

export default router