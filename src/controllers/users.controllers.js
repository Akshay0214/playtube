import { User } from "../models/user.models.js"
import {ApiError} from "../utils/ApiError.utils.js"
import {ApiResponse} from "../utils/ApiResponse.utils.js"
import { cloudinaryUploader } from "../utils/cloudinary.utils.js"
import {refreshTokenGenerator} from "../utils/jwtAuthTokens.utils.js"

const userRegister = async (req, res) => {
    const { username, email, fullName, password } = req.body
    
    if(!username || !email || !password){
        throw new ApiError(400, "please provide all the required fields")
    }

    const userExist = await User.find({username: username})
    if(userExist.length > 0){
        throw new ApiError(400, "user with username already exist")
    }


    const avatarLocalPath = req.files?.avatar[0]?.path
    const coverLocalPath = req.files?.coverImage[0]?.path

    const avatarUrl = await cloudinaryUploader(avatarLocalPath)
    const coverImageUrl = await cloudinaryUploader(coverLocalPath)



    try {
        await User.create({
            username,
            email,
            password,
            fullName: fullName || "",
            avatar: avatarUrl?.url || "",
            coverImage: coverImageUrl?.url || ""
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