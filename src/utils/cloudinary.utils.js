import {v2 as cloudinary} from "cloudinary"
import { ApiError } from "./ApiError.utils.js";
import fs from "fs"


cloudinary.config ({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});



const cloudinaryUploader = async (localFilePath) => {
    if(!localFilePath) return null

    try {
        const cloudinaryResponse = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto"
        })
        
        fs.unlinkSync(localFilePath)
        
        return cloudinaryResponse
    } catch (error) {
        if (fs.existsSync (localFilePath)) {
            fs.unlinkSync (localFilePath);
        }
        console.log(error)
        throw new ApiError(501, "Error while uploading on cloudinary")
    }
}

export { cloudinaryUploader }