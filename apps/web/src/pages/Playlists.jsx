import { useQuery } from "@tanstack/react-query"
import playlistApi from "../api/playlist.api"
import { NavLink, useParams } from "react-router";
import { useAuth } from "../features/AuthContext";
import subsApi from "../api/subs.api";
import { Loading, PlaylistCard } from "../components";

function Playlists(){

    const {user} = useAuth()
    const username = (useParams().username !== undefined) ? useParams().username : user?.username;

    const isOwner = user?.username == username

    const {data : playlists, isLoading : playlistsLoading} = useQuery({
        queryKey : ["playlists", username],

        queryFn : async () => {
            try {
                const channel = await subsApi.getChannel(username);
                if(isOwner){
                    const res = await playlistApi.getAllPlaylistsByUser(channel?.data?.data?.id);
                    return res?.data?.data;
                } else {
                    const res = await playlistApi.getAllPublicPlaylistsByUser(channel?.data?.data?.id)
                    return res?.data?.data;
                }
            } catch (error) {
                throw error
            }
        } 
    })

    if(playlistsLoading){
        return <Loading text={"Playlists"}/>
    }

    return (
        <>
            {isOwner && <NavLink to={`/createPlaylist`}>
                <div className=" w-max mt-6 ml-4 p-2 rounded-xl border-b border-t hover:bg-hover">
                    Create New Playlist
                </div>
            </NavLink>}

            {playlists.length == 0 && <div className="h-full flex justify-center items-center text-2xl">No Playlists Created Yet...</div>}
            
            <div className="grid grid-cols-4 gap-10 p-4 justify-evenly">
                {playlists && playlists.map((playlist) => (
                    <div key={playlist?.id}>
                        <PlaylistCard src={playlist.items[0]?.post.thumbnail} alt={playlist.title} to={`/playlist/${playlist.id}`} title={playlist.title} status={playlist.status} totalVids={playlist.items.length}/>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Playlists