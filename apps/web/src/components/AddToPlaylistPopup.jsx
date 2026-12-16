import { useEffect, useRef } from "react"
import Button from "./Button"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useAuth } from "../features/AuthContext"
import playlistApi from "../api/playlist.api"

function AddToPlaylistPopup({isOpen, onClose, addedToPlaylists, postId}){

    const {user} = useAuth()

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

    const addToPlaylist = (playlistId) => {

        const payload = {}

        payload.playlistId = playlistId
        payload.postId = postId

        addToPlaylistMutation.mutate(payload)
    }

    const removeFromPlaylistMutation = useMutation({
        mutationFn : playlistApi.removeFromPlaylist,

        onSuccess : () => {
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

    useEffect(() => {
        document.querySelector("#post").style.overflow = "hidden"

        return () => {
            document.querySelector("#post").style.overflow = "visible"
        }
    }, [isOpen, onClose])

    if(isLoading){
        return <div>Loading...</div>
    }

    return (
        <div className="fixed top-[80%] p-4 h-min w-[20vw] z-50 bg-background-1 text-white">
            <div className="flex w-full justify-between items-center">
                <div className="border-b">
                    Your Playlists
                </div>

                <Button onClick={() => onClose()} className="rounded pl-1 pr-1">Close</Button>
            </div>

            <div>
                {playlists && playlists.map((playlist) => (
                    <div key={playlist.id} className="w-full p-1 items-center justify-between flex">
                        <div className="text-sm rounded pl-1 pr-1 w-1/3 flex justify-center">
                            {addedToPlaylists.some((item) => item.playlistId == playlist.id) ? <Button onClick={() => removeFromPlaylist(playlist.id)} disabled={removeFromPlaylistMutation.isPending}>{removeFromPlaylistMutation.isPending && removeFromPlaylistMutation.variables.playlistId == playlist.id ? 'Removing...' : 'Remove'}</Button> : <Button onClick={() => addToPlaylist(playlist.id)} disabled={addToPlaylistMutation.isPending}>{addToPlaylistMutation.isPending && addToPlaylistMutation.variables.playlistId == playlist.id ? 'Adding...' : 'Add'}</Button>}
                        </div>

                        <div className="w-2/3 flex justify-center p-1">
                            {playlist.title}
                        </div>

                        <div className="text-xs -l -r rounded w-1/3 flex justify-center">
                            {playlist.status}
                        </div>

                    </div>
                ))}
                {playlists.length == 0 && <div>
                        You Dont Have Playlists...
                    </div>}
            </div>
        </div>
    )
}

export default AddToPlaylistPopup