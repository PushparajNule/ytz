import api from "./client.js";

class PostApi {

    createPost(payload){
        return api.post("/post/createPost", payload)
    }

    updatePost({payload, id}){
        return api.patch(`/post/updatePost/${id}`, payload)
    }

    getPost(id){
        return api.get(`/post/getPost/${id}`)
    }

    deletePost(id){
        return api.delete(`/post/deletePost/${id}`)
    }

    getAllPosts(cursor){
        return api.get(`/post/getAllPosts`, {
            params : {
                query : cursor
            }
        })
    }

    getAllPostsByUser(id){
        return api.get(`/post/getAllPostsByUser/${id}`)
    }

    getAllPostsBySubs(cursor){
        return api.get(`/post/getAllPostsBySubs`, {
            params : {
                query : cursor
            }
        })
    }

    getAllPubllicPostsByUser(id){
        return api.get(`/post/getAllPubllicPostsByUser/${id}`)
    }

    likePost(id){
        return api.post(`/post/likePost/${id}`)
    }

    dislikePost(id){
        return api.post(`/post/dislikePost/${id}`)
    }

    unlikePost(id){
        return api.post(`/post/unlikePost/${id}`)
    }

    undislikePost(id){
        return api.post(`/post/undislikePost/${id}`)
    }

    getAllLikedPostsByUser(){
        return api.get(`/post/getAllLikedPostsByUser`)
    }

    createWatchHistory(id){
        return api.post(`/post/createWatchHistory/${id}`)
    }

    updateWatchHistory(payload){
        return api.patch(`/post/updateWatchHistory`, payload)
    }

    getWatchHistory(){
        return api.get(`/post/getWatchHistory`)
    }

    deleteWatchHistory(id){
        return api.delete(`/post/deleteWatchHistory/${id}`)
    }

    getPostWatchHistory(id){
        return api.get(`/post/getPostWatchHistory/${id}`)
    }

    updatePostViews(payload){
        return api.post(`/post/updatePostViews`, payload)
    }

    search(data){
        return api.get(`/post/search`, {params : {query : data}})
    }
}

const postApi = new PostApi()

export default postApi