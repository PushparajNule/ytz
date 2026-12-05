import { useNavigate } from "react-router"
import { useAuth } from "../features/AuthContext"
import { useForm } from "react-hook-form"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import playlistApi from "../api/playlist.api"
import { Button, Input } from "../components"

function CreatePlaylist(){

    const {user} = useAuth()

    const navigate = useNavigate()

    const {register, handleSubmit} = useForm({defaultValues : {
        status : "PUBLIC"
    }})

    const queryClient = useQueryClient()

    const playlistMutation = useMutation({
        mutationFn : playlistApi.createPlaylist,

        onSuccess : () => {
            queryClient.invalidateQueries({
                queryKey : ["playlists"]
            })

            navigate(`/playlists`)
        },

        onError : (error) => {
            error.response.data.errors
        }
    })

    const submitPlaylist = async (data) => {
    
        const payload = {}

        if(data.title !== undefined){
            payload.title = data.title
        }

        if(data.description !== undefined || data.description !== ""){
            payload.description = data.description
        }

        if(data.status !== undefined){
            payload.status = data.status
        }

        playlistMutation.mutate(payload)
    }
    return (
        <div>
            <form onSubmit={handleSubmit(submitPlaylist)}>
                <div>
                    <Input {...register("title")} label="Playlist Title" placeholder="Title" className="border" required={true} />
                    <Input {...register("description")} label="Playlist Description" placeholder="Description" className="border" required={false} />
                </div>

                <div>
                    <label>Status Of The Post : </label>
                    <div>
                        <input {...register("status")} type="radio" value="PUBLIC" error={playlistMutation.error} className="border p-1 mr-2"/>
                        <label>PUBLIC</label>
                    </div>
                    
                    <div>
                        <input {...register("status")} type="radio" value="PRIVATE" error={playlistMutation.error} className="border p-1 mr-2"/>
                        <label>PRIVATE</label>
                    </div>
                </div>

                <Button type="submit" disabled={playlistMutation.isPending} className="border p-0.5 rounded">{playlistMutation.isPending ? "Creating..." : "Create Playlist"}</Button>
            </form>
        </div>
    )
}

export default CreatePlaylist