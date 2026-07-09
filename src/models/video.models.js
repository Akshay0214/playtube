import mongoose from "mongoose"

const videoSchema = new mongoose.Schema(
    {
        videoFile: {
            type: String,
            required: true
        },
        thumbnail: {
            type: String,
            required : true
        },
        title :{
            type: String,
            required: true,
            index: true
        },
        discription: {
            type: String
        },
        duration: {
            type: Number
        },
        views: {
            type: Number,
            default: 0
        },
        isPublished: {
            type: Boolean,
            default: true
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
    },
    { timestamps: true}
)


export const Video = mongoose.model("Video", videoSchema)