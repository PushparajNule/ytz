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
        console.log(payload)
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
        console.log(payload)
        removeFromPlaylistMutation.mutate(payload)
    }

    useEffect(() => {
        document.body.style.overflow = "hidden"

        return () => {
            document.body.style.overflow = "visible"
        }
    }, [isOpen, onClose])

    if(isLoading){
        return <div>Loading...</div>
    }

    return (
        <div className="border p-2 rounded absolute">
            <div className="flex w-full justify-between">
                <div className="pr-2">
                    Add To Playlists
                </div>

                <Button onClick={() => onClose()} className="hover:bg-red-200 rounded pl-2 pr-2">x</Button>
            </div>

            <div>
                {playlists && playlists.map((playlist) => (
                    <div key={playlist.id} className="w-full p-1 items-center justify-evenly flex">
                        <div className="text-xm hover:bg-amber-200 rounded pl-1 pr-1">
                            {addedToPlaylists.some((item) => item.playlistId == playlist.id) ? <Button onClick={() => removeFromPlaylist(playlist.id)} disabled={removeFromPlaylistMutation.isPending}>-</Button> : <Button onClick={() => addToPlaylist(playlist.id)} disabled={addToPlaylistMutation.isPending}>+</Button>}
                        </div>
                        
                        <div className="text-xm">
                            {playlist.title}
                        </div>

                        <div className="text-xs">
                            {playlist.status}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AddToPlaylistPopup