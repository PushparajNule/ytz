import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useAuth } from "../features/AuthContext"
import playlistApi from "../api/playlist.api"
import { Popover } from "@base-ui/react"
import { useAppToast } from "../hooks/useAppToast";
import Button from "./Button";

function AddToPlaylistPopup({addedToPlaylists, postId}){

    const {user} = useAuth()

    const toast = useAppToast()

    const {data : playlists, isLoading} = useQuery({
        queryKey : ["playlists"],

        queryFn : async () => {
            try {
                const res = await playlistApi.getAllPlaylistsByUser(user.id)
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        }
    })

    const queryClient = useQueryClient()

    const addToPlaylistMutation = useMutation({
        mutationFn : playlistApi.addToPlaylist,

        onSuccess : () => {

            toast.success("Added To Playlist")

            queryClient.invalidateQueries({
                queryKey : ["playlists"]
            }),

            queryClient.invalidateQueries({
                queryKey : ["post", postId]
            })
        },

        onError : (error) => {
            toast.error("Already In Playlist")
        }
    })

    const addToPlaylist = (playlistId) => {

        const payload = {}

        payload.playlistId = playlistId
        payload.postId = postId

        addToPlaylistMutation.mutate(payload)
    }

    const removeFromPlaylistMutation = useMutation({
        mutationFn : playlistApi.removeFromPlaylist,

        onSuccess : () => {

            toast.success("Removed From Playlist")

            queryClient.invalidateQueries({
                queryKey : ["playlists"]
            }),

            queryClient.invalidateQueries({
                queryKey : ["post", postId]
            })
        },

        onError : (error) => {
            error.response.data.errors
        }
    })

    const removeFromPlaylist = (playlistId) => {

        const payload = {}

        payload.playlistId = playlistId
        payload.postId = postId

        removeFromPlaylistMutation.mutate(payload)
    }

    if(isLoading){
        return <div>Loading...</div>
    }

    return (
    <Popover.Root>
        <Popover.Trigger openOnHover={true} className={`hover:text-white cursor-pointer rounded-xl`}>
            Add To Playlist
        </Popover.Trigger>

        <Popover.Portal>
        <Popover.Positioner>
            <Popover.Popup className={`bg-background-1 p-4 cursor-pointer rounded-xl border border-background-1 mt-8 mb-8 hover:border-gray-400`}>
            {playlists.length == 0 ? <Popover.Description render={<div/>} className={`text-gray-400 flex flex-col justify-center items-center`}>
                <div>You Have No Playlists</div>
            </Popover.Description> : <Popover.Description render={<div/>} className={`text-gray-400 flex flex-col justify-center items-center`}>
                {playlists && playlists.map((playlist) => (
                    <div key={playlist.id} className="flex justify-between w-50 items-center p-2">
                        <div className="text-sm text-white">
                            {addedToPlaylists?.some((item) => item?.playlistId == playlist?.id) ? 
                            <Button className={removeFromPlaylistMutation.isPending && removeFromPlaylistMutation.variables.playlistId == playlist.id && `text-gray-400`} onClick={() => removeFromPlaylist(playlist.id)} disabled={removeFromPlaylistMutation.isPending}>Remove</Button> : 
                            <Button className={addToPlaylistMutation.isPending && addToPlaylistMutation.variables.playlistId == playlist.id && `text-gray-400`} onClick={() => addToPlaylist(playlist.id)} disabled={addToPlaylistMutation.isPending}>Add</Button>}
                        </div>

                        <div>
                            <div className={`text-white`}>
                                {playlist.title}
                            </div>

                            <div className="text-sm">
                                {playlist.status}
                            </div>
                        </div>
                        
                    </div>
                ))}
            </Popover.Description>}
            </Popover.Popup>
        </Popover.Positioner>
        </Popover.Portal>
    </Popover.Root>
    )
}

export default AddToPlaylistPopup