import { prisma } from "../db/db.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import AsyncHandler from "../utils/AsyncHandler.js";

const addToWatchLater = AsyncHandler(async (req, res) => {

    const userId = req.user.id
    const postId = req.params.id

    await prisma.watchList.upsert({
        where : {
            userId_postId : {
                userId : userId,
                postId : postId
            }
        },

        update : {
            userId : userId,
            postId : postId
        },

        create : {
            userId : userId,
            postId : postId
        }
    })

    res.status(200).json(new ApiResponse(200, null, "Added To Watch Later"))
})

const getWatchLater = AsyncHandler(async (req, res) => {

    const userId = req.user.id

    const watchLater = await prisma.watchList.findMany({
        where : {
            userId : userId
        },

        include : {
            post : {
                select : {
                    id : true,
                    thumbnail : true,
                    title : true,
                    views : true
                }
            },

            user : {
                select : {
                    username : true,
                    avatar : true,
                }
            }
        },

        orderBy : {
            addedAt : "desc"
        }
    })

    res.status(200).json(new ApiResponse(200, watchLater, "Watch Later Fetched"))
})

const removeFromWatchLater = AsyncHandler(async (req, res) => {

    const userId = req.user.id
    const postId = req.params.id

    await prisma.watchList.delete({
        where : {
            userId_postId : {
                userId : userId,
                postId : postId
            }
        }
    })

    res.status(200).json(new ApiResponse(200, null, "Removed From Watch Later"))
})

const createPlaylist = AsyncHandler(async (req, res) => {

    const userId = req.user.id
    const { status, title, description } = req.body

    await prisma.playList.create({
        data : {
            userId : userId,
            status : status,
            title : title,
            ...(description !== undefined && {description})
        }
    })

    res.status(201).json(new ApiResponse(201, null, "Playlist Created Successfully"))
})

const addToPlaylist = AsyncHandler(async (req, res) => {

    const { playlistId, postId } = req.body
    const userId = req.user.id

    await prisma.playListItem.create({
        data : {
            playlistId : playlistId,
            postId : postId,
            userId : userId
        }
    })

    res.status(201).json(new ApiResponse(201, null, "Added To Playlist"))
})

const getPlaylist = AsyncHandler(async (req, res) => {

    const playlistId = req.params.id

    const playlist = await prisma.playList.findUnique({
        where : {
            id : playlistId
        },

        include : {
            user : {
                select : {
                    username : true,
                    avatar : true
                }
            },
            items : {
                include : {
                    post : {
                        select : {
                            id : true,
                            thumbnail : true,
                            title : true,
                            views : true,
                            user : {
                                select : {
                                    username : true,
                                    avatar : true
                                }
                            }
                        },
                    },
                },
                orderBy : {
                    addedAt : "desc"
                }
            }
        }
    })

    res.status(200).json(new ApiResponse(200, playlist, "Playlist Fetched"))
})

const getAllPlaylistsByUser = AsyncHandler(async (req, res) => {

    const userId = req.params.id

    const playlists = await prisma.playList.findMany({
        where : {
            userId :  userId
        },

        include : {
            items : {
                select : {
                    post : {
                        select : {
                            thumbnail : true
                        }
                    }
                },
                orderBy : {
                    addedAt : "desc"
                }
            }
        },

        orderBy : {
            updatedAt : "desc"
        }
    })

    res.status(200).json(new ApiResponse(200, playlists, "User Playlists Fetched"))
})

const getAllPublicPlaylistsByUser = AsyncHandler(async (req, res) => {

    const userId = req.params.id

    const playlists = await prisma.playList.findMany({
        where : {
            userId :  userId,
            status : "PUBLIC"
        },

        include : {
            items : {
                select : {
                    post : {
                        select : {
                            thumbnail : true
                        }
                    }
                },
                orderBy : {
                    addedAt : "desc"
                }
            }
        },

        orderBy : {
            createdAt : "desc"
        }
    })

    res.status(200).json(new ApiResponse(200, playlists, "User Playlists Fetched"))
})

const deletePlaylist = AsyncHandler(async (req, res) => {

    const playlistId = req.body.playlistId

    await prisma.playList.delete({
        where : {
            id : playlistId
        }
    })

    res.status(200).json(new ApiResponse(200, null, "Playlist Deleted"))
})

const removeFromPlaylist = AsyncHandler(async (req, res) => {

    const { playlistId, postId } = req.body

    await prisma.playListItem.delete({
        where : {
            playlistId_postId : {
                playlistId : playlistId,
                postId : postId
            }
        }
    })

    res.status(200).json(new ApiResponse(200, null, "Post Removed From Playlist"))
})

export {addToWatchLater, getWatchLater, removeFromWatchLater, createPlaylist, addToPlaylist, getPlaylist, getAllPlaylistsByUser, deletePlaylist, removeFromPlaylist, getAllPublicPlaylistsByUser}