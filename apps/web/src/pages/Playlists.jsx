import { useQuery } from "@tanstack/react-query"
import playlistApi from "../api/playlist.api"
import { NavLink, useParams } from "react-router";
import { useAuth } from "../features/AuthContext";
import subsApi from "../api/subs.api";
import { PlaylistCard } from "../components";

function Playlists(){

    const {user} = useAuth()
    const username = (useParams().username !== undefined) ? useParams().username : user?.username;

    const isOwner = user?.username == username

    const {data : playlists, isLoading : playlistsLoading} = useQuery({
        queryKey : ["playlists"],

        queryFn : async () => {
            try {
                const channel = await subsApi.getChannel(username);
                const res = await playlistApi.getAllPlaylistsByUser(channel?.data?.data?.id);
                return res?.data?.data;
            } catch (error) {
                throw error
            }
        } 
    })

    console.log(playlists)

    if(playlistsLoading){
        return <div>Loading...</div>
    }

    if(!playlists){
        return <div>No Playlists Created Yet...</div>
    }

    return (
        <>
            {isOwner && <NavLink to={`/createPlaylist`}>
                <div className="border w-max p-2 rounded-2xl">
                    Create New Playlist
                </div>
            </NavLink>}
            
            <div className="flex flex-wrap justify-evenly">
                {playlists && playlists.map((playlist) => (
                    <div key={playlist?.id}>
                        <PlaylistCard alt={playlist.title} to={`/playlist/${playlist.id}`}/>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Playlists