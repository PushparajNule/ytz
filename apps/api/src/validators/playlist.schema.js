import {z} from 'zod'

const paramSchema = z.object({
    id : z.string().min(1, {
    message : "Invalid Id"
    }).optional(),

    username : z.string().min(1, {
    message : "Invalid Id"
    }).optional(),
})

const createPlaylistSchema = z.object({
    title : z.string().min(1, {
        message : "Title Is Required"
    }).max(64, {
        message : "Title Limit Exceeded"
    }),

    description : z.string().max(256, {
        message : "Description Limit Exceeded"
    }).optional(),
    
    status : z.enum(["PUBLIC", "PRIVATE"]),
})

const addToPlaylistSchema = z.object({
    playlistId : z.string().min(1, {
        message : "Invalid Id"
    }),

    postId : z.string().min(1, {
        message : "Invalid Id"
    })
})

const RemoveFromPlaylistSchema = addToPlaylistSchema.partial()

const deletePlaylistSchema = addToPlaylistSchema.partial()

export {createPlaylistSchema, addToPlaylistSchema, RemoveFromPlaylistSchema, paramSchema, deletePlaylistSchema}