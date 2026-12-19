import { Field } from "@base-ui/react"
import { Form } from "@base-ui/react"
import { Button } from "@base-ui/react"
import { Radio } from "@base-ui/react"
import { RadioGroup } from "@base-ui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useId, useState } from "react"
import { useNavigate } from "react-router"
import postApi from "../api/post.api"
import { useAppToast } from "../hooks/useAppToast"

function CreatePost(){

    const id = useId()

    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const toast = useAppToast()

    const queryClient = useQueryClient()

    const createPostMutation = useMutation({
        mutationFn : postApi.createPost,

        onMutate : () => {
            setLoading(true)
            toast.info("Uploading Post...")
            navigate("/")
        },

        onSuccess : () => {

            setLoading(false)

            toast.success("Post Uploaded...")
            
            toast.close(toast.success.id)

            queryClient.invalidateQueries({
                queryKey : ["posts"]
            })

        },

        onError : (error) => {
            toast.error(error.message)
        },

        onSettled : () => {
            setLoading(false)
        }
    })

    const submitPost = async (event) => {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        const data = new FormData()

        data.append("title", formData.get('title'))
        data.append("description", formData.get('description'))
        data.append("status", formData.get('status'))
        data.append("video", formData.get('video'))
        if(formData.get('thumbnail').size != 0){
            data.append("thumbnail", formData.get('thumbnail'))
        }

        createPostMutation.mutate(data)
    }

    return (
        <div className="h-full w-full flex justify-center items-center">
            <Form className="flex w-full max-w-64 flex-col gap-4" onSubmit={submitPost}>
                <Field.Root name="title" className="flex flex-col items-start gap-1">
                    <Field.Label className=" font-bold text-neutral-950 dark:text-white">
                        Title
                    </Field.Label>
                    <Field.Control type="text" required placeholder="Title" className="h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2  any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"/>
                    <Field.Error className=" text-red-700 dark:text-red-400" />
                </Field.Root>

                <Field.Root name="description" className="flex flex-col items-start gap-1">
                    <Field.Label className=" font-bold text-neutral-950 dark:text-white">
                        Description
                    </Field.Label>
                    <Field.Control render={<textarea />} rows="4" placeholder="Description" className="h-24 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2  any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"/>
                    <Field.Error className=" text-red-700 dark:text-red-400" />
                </Field.Root>

                <Field.Root name="thumbnail" className="flex flex-col items-start gap-1">
                    <Field.Label className=" font-bold text-neutral-950 dark:text-white">
                        Thumbnail
                    </Field.Label>
                    <Field.Control type="file" accept="image/*" className="h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2  any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"/>
                    <Field.Error className=" text-red-700 dark:text-red-400" />
                </Field.Root>

                <Field.Root name="video" className="flex flex-col items-start gap-1">
                    <Field.Label className=" font-bold text-neutral-950 dark:text-white">
                        Video
                    </Field.Label>
                    <Field.Control type="file" required accept="video/*" className="h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2  any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"/>
                    <Field.Error className=" text-red-700 dark:text-red-400" />
                </Field.Root>

                <RadioGroup name="status" aria-labelledby={id} defaultValue={"PUBLIC"} className="flex flex-col items-start gap-1 text-neutral-950 dark:text-white">
                    <div id={id} className=" font-bold">
                        Status
                    </div>

                    <label className="flex items-center gap-2  font-normal text-neutral-950 dark:text-white">
                        <Radio.Root value="PUBLIC" className="flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-checked:bg-neutral-950 data-checked:text-white dark:data-checked:bg-white dark:data-checked:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
                            <Radio.Indicator className="flex items-center justify-center data-unchecked:hidden before:size-2 before:rounded-full before:bg-current"/>
                        </Radio.Root>
                        
                        PUBLIC  
                    </label>

                    <label className="flex items-center gap-2  font-normal text-neutral-950 dark:text-white">
                        <Radio.Root value="PRIVATE" className="flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-checked:bg-neutral-950 data-checked:text-white dark:data-checked:bg-white dark:data-checked:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
                            <Radio.Indicator className="flex items-center justify-center data-unchecked:hidden before:size-2 before:rounded-full before:bg-current"/>
                        </Radio.Root>
                        
                        PRIVATE
                    </label>
                </RadioGroup>

                <Button disabled={loading} focusableWhenDisabled type="submit" className="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3  leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-disabled:bg-neutral-100 active:not-data-disabled:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white data-disabled:border-neutral-500 data-disabled:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-disabled:bg-neutral-800 dark:active:not-data-disabled:bg-neutral-700 dark:data-disabled:border-neutral-400 dark:data-disabled:text-neutral-400">
                    Submit
                </Button>
            </Form>
    </div>
    )
}

export default CreatePost