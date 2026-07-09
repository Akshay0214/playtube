import { app } from "../app.js"
import { Router } from "express"
import { userRegister } from "../controllers/users.controllers.js"

const router = Router()


router.route("/register").post(userRegister)


export default router