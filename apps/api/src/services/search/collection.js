import typesense from "../../utils/Typesense.js";

const postSchema = {
    name : "posts",

    fields: [
        { name: "title", type: "string" },
        { name: "description", type: "string", optional: true },
        { name: "username", type: "string" },
        { name: "owner", type: "string", facet: true },
        { name : "avatar", type : "string"},
        { name: "thumbnail", type: "string", optional: true },
        { name: "status", type: "string", facet: true },
        { name: "views", type: "int32" },
        { name: "createdAt", type: "int64" }
    ],

    default_sorting_field : "views"
};

const createPostCollection = async () => {
    try {
        await typesense.collections("posts").delete();
        const collection = await typesense.collections().create(postSchema)
        console.log(collection.name)
        return collection;
    } catch (error) {
        if(error.httpStatus === 409){
            console.log("Posts collection already exists");
            return;
        }
        throw error;
    }
}

export default createPostCollection;