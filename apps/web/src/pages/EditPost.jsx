import { Field } from "@base-ui/react"
import { Form } from "@base-ui/react"
import { Button } from "@base-ui/react"
import { Radio } from "@base-ui/react"
import { RadioGroup } from "@base-ui/react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useId, useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router"
import postApi from "../api/post.api"
import { Loading } from "../components"
import { useAppToast } from "../hooks/useAppToast"

function EditPost(){

    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const toast = useAppToast()

    const {id : postId} = useParams()
    
    const id = useId()
    
    const {data : post, isLoading} = useQuery({
        queryKey : ["post", postId],
        
        queryFn : async () => {
            try {
                const res = await postApi.getPost(postId)
                return res?.data?.data;
            } catch (error) {
                console.log(error)
            }
        }
    })

    const queryClient = useQueryClient()

    const updatePostMutation = useMutation({
        mutationFn : postApi.updatePost,

        onMutate : () => {
            setLoading(true)
            toast.success("Updating Post...")
        },

        onSuccess : () => {

            setLoading(false)

            toast.success("Post Updated...")

            navigate(`/post/${postId}`)

            queryClient.invalidateQueries({
                queryKey : ["post", postId]
            })
        },

        onError : (error) => {
            toast.error(error.message)
        },

        onSettled : () => {
            setLoading(false)
        }
    })

    const submitPost = (event) => {

        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        const data = new FormData()

        data.append("title", formData.get('title'))
        data.append("description", formData.get('description'))
        data.append("status", formData.get('status'))
        if(formData.get('thumbnail').size != 0){
            data.append("thumbnail", formData.get('thumbnail'))
        }

        updatePostMutation.mutate({payload : data, id : postId})
    }
    
    const [status, setStatus] = useState(post?.status ?? "PUBLIC")

    useEffect(() => {
        if(post?.status){
            setStatus(post.status)
        }
    }, [post?.status])

    if(isLoading){
        <Loading />
    }
    
    return (
    <div className="h-full w-full flex justify-center items-center">
            <Form className="flex w-full max-w-64 flex-col gap-4" onSubmit={submitPost}>
                <Field.Root name="title" className="flex flex-col items-start gap-1">
                    <Field.Label className=" font-bold text-neutral-950 dark:text-white">
                        Title
                    </Field.Label>
                    <Field.Control type="text" defaultValue={post?.title} placeholder="Title" className="h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2  any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"/>
                    <Field.Error className=" text-red-700 dark:text-red-400" />
                </Field.Root>

                <Field.Root name="description" className="flex flex-col items-start gap-1">
                    <Field.Label className=" font-bold text-neutral-950 dark:text-white">
                        Description
                    </Field.Label>
                    <Field.Control render={<textarea />} rows="4" defaultValue={post?.description} placeholder="Description" className="h-24 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2  any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"/>
                    <Field.Error className=" text-red-700 dark:text-red-400" />
                </Field.Root>

                <Field.Root name="thumbnail" className="flex flex-col items-start gap-1">
                    <Field.Label className=" font-bold text-neutral-950 dark:text-white">
                        Thumnail
                    </Field.Label>
                    <Field.Control type="file" accept="image/*" className="h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2  any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"/>
                    <Field.Error className=" text-red-700 dark:text-red-400" />
                </Field.Root>

                <RadioGroup name="status" aria-labelledby={id} defaultValue={status} onValueChange={(value) => setStatus(value)} className="flex flex-col items-start gap-1 text-neutral-950 dark:text-white">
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

export default EditPost