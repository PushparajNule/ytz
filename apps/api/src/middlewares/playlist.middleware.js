import { prisma } from "../db/db.js";
import ApiError from "../utils/ApiError.js";
import AsyncHandler from "../utils/AsyncHandler.js";

const checkPlaylistOwnerShip = AsyncHandler(async (req, res, next) => {

    const userId = req.user.id
    const playlistId = req.body.playlistId

    if(!playlistId){
        throw new ApiError(400, "Invalid Id")
    }

    const playlist = await prisma.playList.findUnique({
        where : {
            id : playlistId
        }
    })

    if(!playlist){
        throw new ApiError(401, "Playlist Doesn't Exist")
    }

    if(playlist.userId !== userId){
        throw new ApiError(404, "Not Authorized To Perform This Action")
    }

    req.playlist = playlist
    
    next()
})

export default checkPlaylistOwnerShip;