import { User } from "../models/user.models.js";
import {ApiError} from "../utils/ApiError.utils.js"
import {ApiResponse} from "../utils/ApiResponse.utils.js"
import {refreshTokenGenerator} from "../utils/jwtAuthTokens.utils.js"

const userRegister = async (req, res) => {
    const { username, email, fullName, password } = req.body
    
    if(!username || !email || !password){
        throw new ApiError(400, "please provide all the required fields")
    }


    try {
        await User.create({
            username,
            email,
            password,
            fullName: fullName || ""
        })

        res.send(new ApiResponse(201, "Registered succcessfully"))
        
    } catch (error) {
        console.log(error)
        throw new ApiError(501, "Error while creating user")
    }
}



export {
    userRegister
}