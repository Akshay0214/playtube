import { app } from "../app.js"
import { Router } from "express"
import { userRegister } from "../controllers/users.controllers.js"
import { upload } from "../midlewares/multer.middlewares.js"

const router = Router()


router.route("/register").post(upload.fields([
    {
        name : "avatar",
        maxCount: 1
    }, {
        name: "coverImage",
        maxCount: 1
    }
]), userRegister)


export default router