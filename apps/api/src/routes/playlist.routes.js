import { addToWatchLater, getWatchLater, removeFromWatchLater, createPlaylist, addToPlaylist, getAllPlaylistsByUser, getPostsInPlaylist, deletePlaylist, removeFromPlaylist, getAllPublicPlaylistsByUser } from "../controllers/playlist.controllers.js";
import express from "express";
import authMiddleware from '../middlewares/auth.middleware.js';
import { validateRequest } from '../middlewares/validateRequest.js';
import { addToPlaylistSchema, createPlaylistSchema, deletePlaylistSchema, paramSchema, RemoveFromPlaylistSchema } from '../validators/playlist.schema.js';
import checkPlaylistOwnerShip from "../middlewares/playlist.middleware.js";

const route = express.Router()

route.post("/addToWatchLater/:id", authMiddleware, validateRequest(paramSchema, "params"), addToWatchLater)

route.get("/getWatchLater", authMiddleware, getWatchLater)

route.delete("/removeFromWatchLater/:id", authMiddleware, validateRequest(paramSchema, "params"), removeFromWatchLater)

route.post("/createPlaylist", authMiddleware, validateRequest(createPlaylistSchema), createPlaylist)

route.post("/addToPlaylist", authMiddleware, validateRequest(addToPlaylistSchema), checkPlaylistOwnerShip, addToPlaylist)

route.get("/getAllPlaylistsByUser/:id", authMiddleware, validateRequest(paramSchema, "params"), getAllPlaylistsByUser)

route.get("/getAllPublicPlaylistsByUser/:id", validateRequest(paramSchema, "params"), getAllPublicPlaylistsByUser)

route.get("/getPostsInPlaylist/:id", validateRequest(paramSchema, "params"), getPostsInPlaylist)

route.delete("/deletePlaylist", authMiddleware, validateRequest(deletePlaylistSchema), checkPlaylistOwnerShip, deletePlaylist)

route.delete("/removeFromPlaylist", authMiddleware, validateRequest(RemoveFromPlaylistSchema), checkPlaylistOwnerShip, removeFromPlaylist)

export default route;