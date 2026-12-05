import { useParams } from "react-router"
import { useAuth } from "../features/AuthContext"
import { useQuery } from "@tanstack/react-query"
import playlistApi from "../api/playlist.api"

function PlaylistPosts() {

    const {user} = useAuth()

    const {playlistId} = useParams()

    const {data : playlistPosts, isLoading : playlistLoading} = useQuery({
        queryKey : ["playlist", playlistId],

        queryFn : async () => {
            try {
                const res = await playlistApi.getPostsInPlaylist(playlistId)
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        }
    })

    console.log(playlistPosts)

    if(playlistLoading){
        return <div>Loading...</div>
    }
    
    return (
        <div className="flex border h-full justify-between">
            <div className="border w-full">
                playlist info
            </div>

            <div className="border w-full">
                playlist posts
            </div>
        </div>
    )
}

export default PlaylistPosts