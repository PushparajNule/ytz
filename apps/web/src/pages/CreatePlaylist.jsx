import { useNavigate } from "react-router"
import { useAuth } from "../features/AuthContext"
import { useForm } from "react-hook-form"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import playlistApi from "../api/playlist.api"
import { Button, Input } from "../components"

function CreatePlaylist(){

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
        <div className="h-full w-full flex justify-center items-center">
            <div className="border border-gray-400 w-[40vw] flex justify-center items-center rounded p-4">
                <form onSubmit={handleSubmit(submitPlaylist)} className="text-xl w-full h-full">
                    <div className="flex p-4">
                        <Input {...register("title")} label="Playlist Title :" placeholder="Title" className="border border-gray-400 p-1 mt-2" required={true} />
                        <Input {...register("description")} type="textarea" label="Playlist Description :" placeholder="Description" className="border border-gray-400 p-1 mt-2" required={false} />
                    </div>

                    <div className="flex p-4">
                        <label>Status Of The Post : </label>
                        <div className="pl-2 pr-2">
                            <input {...register("status")} type="radio" value="PUBLIC" error={playlistMutation.error} className=" p-1 mr-2"/>
                            <label>PUBLIC</label>
                        </div>
                        
                        <div>
                            <input {...register("status")} type="radio" value="PRIVATE" error={playlistMutation.error} className=" p-1 mr-2"/>
                            <label>PRIVATE</label>
                        </div>
                    </div>
                    <Button type="submit" disabled={playlistMutation.isPending} className="ml-2 rounded">{playlistMutation.isPending ? "Creating..." : "Create Playlist"}</Button>
                </form>
            </div>
        </div>
    )
}

export default CreatePlaylist