import { Router } from "express"
import { getUsers, createUser } from "../controllers/user.controller.js"

const router = Router()

router.get("/", getUsers)
router.post("/create", createUser)

export default router