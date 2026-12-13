import typesense from "../../utils/Typesense.js";
import {prisma} from "../../db/db.js"
import createPostCollection from "./collection.js";

export const indexAllPosts = async () => {

    await createPostCollection()

    const posts = await prisma.post.findMany({
        where: {
            status: "PUBLIC" // Adjust to your Status enum
        },

        include: {
            user: {
                select: {
                    username: true,
                    avatar : true
                }
            },

            _count: {
                select: {
                    views: true
                }
            }
        }
    });

    const documents = posts.map(post => ({
        id: post.id,

        title: post.title,

        description: post.description ?? "",

        username: post.user.username,

        owner: post.owner,

        avatar : post.user.avatar,

        thumbnail: post.thumbnail ?? "",

        status: post.status,

        views: post._count.views,

        createdAt: Math.floor(
            post.createdAt.getTime() / 1000
        )
    }));

    if (!documents.length) {
        console.log("No published posts found");
        return;
    }

    const results = await typesense
        .collections("posts")
        .documents()
        .import(documents, {
            action: "upsert"
        });

    const failed = results.filter(
        result => !result.success
    );

    console.log({
        total: documents.length,
        successful: documents.length - failed.length,
        failed: failed.length
    });

    if (failed.length) {
        console.error(failed);
        throw new Error("Some posts failed to index");
    }
}

indexAllPosts();