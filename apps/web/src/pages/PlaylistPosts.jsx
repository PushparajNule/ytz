import { data, useParams } from "react-router"
import { useAuth } from "../features/AuthContext"
import { useQuery } from "@tanstack/react-query"
import playlistApi from "../api/playlist.api"
import Icon from "../components/Icon"
import { Loading, PostCard } from "../components"

function PlaylistPosts() {

    const {user} = useAuth()

    const {playlistId} = useParams()

    const {data : playlist, isLoading : playlistLoading} = useQuery({
        queryKey : ["playlist", playlistId],

        queryFn : async () => {
            try {
                const res = await playlistApi.getPlaylist(playlistId)
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        }
    })

    console.log(playlist)

    if(playlistLoading){
        return <Loading text={"Playlist"}/>
    }
    
    return (
        <div className="grid grid-cols-[60%_40%] gap-5 min-w-0">
            <div className="w-[60vw] p-4">
                <div className="flex items-center gap-2">
                    <Icon src={playlist.items[0].post.thumbnail} className="rounded-xl w-full"/>
                </div>

                <div className="flex w-full mt-4 items-center text-4xl p-2">
                    {playlist.title}
                </div>

                <div className="flex justify-evenly items-center mt-4">
                    <div className="flex items-center justify-between mt-2 w-[10vw]">
                        <div className="pr-2">
                            <Icon src={playlist.user.avatar} className="h-14 w-14" />
                        </div>

                        <div>
                            by {playlist.user.username}
                        </div>
                    </div>

                    <div className="flex items-center mt-2 justify-evenly w-full">
                        <div className="">
                            {playlist.items.length} Videos
                        </div>

                        <div className="">
                            last Updated : {playlist.items[0].addedAt.split("T")[0]}
                        </div>

                        {user.id == playlist.userId && <div>
                            Edit Playlist
                        </div>}
                    </div>
                </div>

                <div className="flex w-full items-center text-2xl mt-4 p-2">
                    {playlist.description}
                </div>
            </div>

            <div className="p-2 flex justify-center">
                <div className="max-h-[90vh] overflow-scroll scrollbar-thumb-gray-400">
                    {playlist && playlist.items.map((post) => (
                        <div key={post.post.id}>
                            <PostCard src={post.post.thumbnail} title={post.post.title} avatar={post.post.user.avatar} owner={post.post.user.username} to={`/post/${post.post.id}`} views={post.post.views.length} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default PlaylistPosts