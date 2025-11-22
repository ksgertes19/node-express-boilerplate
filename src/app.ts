import express from "express"
import dotenv from "dotenv"
import userRoutes from "../src/routes/user.routes.js"
import productRoutes from "../src/routes/product.routes.js"
import authRoutes from "../src/routes/auth.routes.js"

dotenv.config()

const app = express()

app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/products", productRoutes)

export default app