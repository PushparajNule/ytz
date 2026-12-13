import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useAuth } from "../features/AuthContext"
import postApi from "../api/post.api"
import { useForm } from "react-hook-form"
import { Input, Button } from "../components"
import { useNavigate } from "react-router"
import { useState } from "react"

function CreatePost(){

    const {user} = useAuth()

    const [progress, setProgres] = useState(0)

    const navigate = useNavigate()

    const {register, handleSubmit} = useForm({defaultValues : {
        status : "PUBLIC"
    }})

    const queryClient = useQueryClient()

    const postMutation = useMutation({
        mutationFn : postApi.createPost,

        onSuccess : () => {
            queryClient.invalidateQueries({
                queryKey : ["posts"]
            })

            navigate("/")
        },

        onError : (error) => {
            error.response.data.errors
        }
    })

    const submitPost = async (data) => {

        const formData = new FormData()

        formData.append("title", data.title)
        formData.append("status", data.status)
        formData.append("video", data.video[0])

        if(data.description !== undefined && data.description !== ""){
            formData.append("description", data.description)
        }

        if(data.thumbnail[0] !== undefined){
            formData.append("thumbnail", data.thumbnail[0])
        }

        postMutation.mutate(formData, setProgres)
    }

    console.log(progress)

    return (
        <>
        <div className="h-full w-full flex justify-center items-center">
            <div className="border border-gray-400 rounded h-amx w-[40vw] p-4 text-xl">
                <form onSubmit={handleSubmit(submitPost)}>
                    <div className="flex justify-between pb-2">
                        <Input {...register("video")} type="file" accept="video/*" error={postMutation.error} label="Select File To Post : " className="p-1"/>
                        <Input {...register("thumbnail")} type="file" accept="image/*" error={postMutation.error} label="Select Thumbnail For Post : " required={false} className="p-1"/>
                    </div>

                    <div className="flex justify-between pb-2">
                        <Input {...register("title")} type="text" error={postMutation.error} label="Title Of The Post : " placeholder="Title" className=""/>
                        <Input {...register("description")} type="textarea" rows="4" error={postMutation.error} label="Description Of The Post : " placeholder="Description" required={false} className=""/>
                    </div>

                    <div className="flex">
                        <label>Status Of The Post : </label>
                        <div>
                            <input {...register("status")} type="radio" value="PUBLIC" error={postMutation.error} className="p-1 mr-2 ml-2"/>
                            <label>PUBLIC</label>
                        </div>
                        
                        <div>
                            <input {...register("status")} type="radio" value="PRIVATE" error={postMutation.error} className="p-1 mr-2 ml-2"/>
                            <label>PRIVATE</label>
                        </div>
                    </div>
                    <Button type="submit" disabled={postMutation.isPending} className="p-0.5 mt-2 rounded">{postMutation.isPending ? "Publishing..." : "Publish"}</Button>
                </form>
            </div>
        </div>
        </>
    )
}

export default CreatePost