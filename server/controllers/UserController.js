import Thumbnail from "../models/Thumbnail.js";

//Controllers to get All User Thumbnails
export const getUsersThumbnails = async (req, res)=>{
    try {
        const {userId} = req.session;

        const thumbnail = await Thumbnail.find({userId}).toSorted({createdAt: -1})
        res.json({thumbnail})
    } catch (error) {
        console.log(error);
        res.status(500).json({message: error.message });
    }
}

//Controllers to get single Thumbnail of a User
export const getThumbnailbyID = async (req, res)=>{
    try {
        const {userId} = req.session;
        const {id} = req.params;

        const thumbnail = await Thumbnail.findOne({userId, _id: id});
        res.json({thumbnail})
    } catch (error) {
        console.log(error);
        res.status(500).json({message: error.message });
    }
}
