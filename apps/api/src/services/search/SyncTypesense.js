import { prisma } from "../../db/db.js"
import typesense from "../../utils/Typesense.js";

const formatPostDocument = (post) => ({
    id: post.id,
    title: post.title,
    description: post.description ?? "",
    username: post.user.username,
    owner: post.owner,
    avatar: post.user.avatar ?? "",
    thumbnail: post.thumbnail ?? "",
    status: post.status,
    views: post._count.views,
    createdAt: Math.floor(post.createdAt.getTime() / 1000)
})

const SyncTypesense = async (postId) => {

    const post = await prisma.post.findUnique({
        where : {
            id : postId
        },

        include : {
            user : {
                select : {
                    username : true,
                    avatar : true
                }
            },

            _count : {
                select : {
                    views : true
                }
            }
        }
    })

    if(!post || post.status == "PRIVATE"){
        try {
            await typesense.collections.documents(postId).delete()
        } catch (error) {
            if (error.httpStatus !== 404) {
                throw error;
            }
        }
    }

    const document = formatPostDocument(post)
    
    await typesense.collections("posts").documents().upsert(document)
}

export default SyncTypesense;