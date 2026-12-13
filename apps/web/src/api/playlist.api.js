import api from "./client";

class PlaylistApi{
    addToWatchLater(id){
        return api.post(`/playlist/addToWatchLater/${id}`)
    }

    getWatchLater(){
        return api.get(`/playlist/getWatchLater`)
    }

    removeFromWatchLater(id){
        return api.delete(`/playlist/removeFromWatchLater/${id}`)
    }

    createPlaylist(payload){
        return api.post(`/playlist/createPlaylist`, payload)
    }

    getPlaylist(id){
        return api.get(`/playlist/getPlaylist/${id}`)
    }

    addToPlaylist(payload){
        return api.post(`/playlist/addToPlaylist`, payload)
    }

    getAllPlaylistsByUser(id){
        return api.get(`/playlist/getAllPlaylistsByUser/${id}`)
    }

    getAllPublicPlaylistsByUser(id){
        return api.get(`playlist/getAllPublicPlaylistsByUser/${id}`)
    }

    deletePlaylist(payload){
        return api.delete(`/playlist/deletePlaylist`, payload)
    }

    removeFromPlaylist(payload){
        return api.delete(`playlist/removeFromPlaylist`, {data : payload})
    }
}

const playlistApi = new PlaylistApi()

export default playlistApi;