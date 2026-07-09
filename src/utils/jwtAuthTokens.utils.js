import jwt from "jsonwebtoken"
import { User } from "../models/user.models.js"

const accessTokenGenerator = async (userId) => {
    const user = User.findById(userId)
    return jwt.sign({
        _id : user._id,
        username : user.username,
        email : user.email
    },
    process.env.ACCESS_TOKEN_SECRETE,
    { expiresIn : "1h" }
)
}


const refreshTokenGenerator = async (userId) => {
    const user = User.findById(userId)
    return jwt.sign({
        _id : user._id,
    },
    process.env.REFRESH_TOKEN_SECRETE,
    { expiresIn : "2d" }
)
}

export { accessTokenGenerator, refreshTokenGenerator }