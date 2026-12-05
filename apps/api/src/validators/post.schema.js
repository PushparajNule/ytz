import {z} from 'zod'

const paramSchema = z.object({
    id : z.string().min(1, {
    message : "Invalid Id"
    }).optional(),

    username : z.string().min(1, {
    message : "Invalid Id"
    }).optional(),
})

const createPostSchema = z.object({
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

const updatePostSchema = createPostSchema.partial()

export {createPostSchema, updatePostSchema, paramSchema}