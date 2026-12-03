import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();    
cloudinary .config({
    cloud_name: process.env.CLOUDINARY_Cloud_name,
    api_key: process.env.CLOUDINARY_API_key,
    api_secret: process.env.CLOUDINARY_API_secret
});

export default cloudinary;