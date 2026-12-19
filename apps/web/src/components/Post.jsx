import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useNavigate, useParams } from "react-router"
import postApi from "../api/post.api"
import Icon from "./Icon"
import Button from "./Button"
import subsApi from "../api/subs.api"
import { useAuth } from "../features/AuthContext"
import ShareBtn from "./ShareBtn"
import VideoPlayer from "./VideoPlayer"
import { useEffect, useRef, useState } from "react"
import playlistApi from "../api/playlist.api"
import AddToPlaylistPopup from "./AddToPlaylistPopup"
import Loading from "./Loading"
import { useAppToast } from "../hooks/useAppToast"

function Post() {

    const {postId} = useParams()

    const {user} = useAuth()

    const toast = useAppToast()

    const navigate = useNavigate()

    const watchLaterRef = useRef(null)
    const likePostRef = useRef(null)
    const dislikePostRef = useRef(null)
    const subscribeRef = useRef(null)

    const {data : post, isLoading, isSuccess} = useQuery({
        queryKey : ["post", postId],

        queryFn : async () => {
            try {
                const res = await postApi.getPost(postId)
                return res?.data?.data;
            } catch (error) {
                throw error
            }
        }
    })

    const queryClient = useQueryClient()

    const subscribeMutation = useMutation({
        mutationFn : subsApi.subscribe,

        onSuccess : () => {

            subscribeRef.current = !(subscribeRef.current)

            toast.success(`Subscribed To ${post?.user?.username}`)

            queryClient.invalidateQueries({
                queryKey : ["user"]
            })

            queryClient.invalidateQueries({
                queryKey : ["post", postId]
            })
        },

        onError : (error) => {
            error.response.data.errors
        }
    })

    const unsubscribeMutation = useMutation({
        mutationFn : subsApi.unsubscribe,

        onSuccess : () => {

            subscribeRef.current = !(subscribeRef.current)

            toast.success(`Unsubscribed To ${post?.user?.username}`)

            queryClient.invalidateQueries({
                queryKey : ["user"]
            })

            queryClient.invalidateQueries({
                queryKey : ["post", postId]
            })
        },

        onError : (error) => {
            error.response.data.errors
        }
    })

    const likeMutation = useMutation({
        mutationFn : postApi.likePost,

        onSuccess : () => {

            likePostRef.current = !(likePostRef.current)
            dislikePostRef.current = !(dislikePostRef.current)

            toast.success("Post Liked")

            queryClient.invalidateQueries({
                queryKey : ["user"]
            })

            queryClient.invalidateQueries({
                queryKey : ["post", postId]
            })
        },

        onError : (error) => {
            error.response.data.errors
        }
    })

    const dislikeMutation = useMutation({
        mutationFn : postApi.dislikePost,

        onSuccess : () => {

            dislikePostRef.current = !(dislikePostRef.current)
            likePostRef.current = !(likePostRef.current)

            toast.success("Post Disliked")

            queryClient.invalidateQueries({
                queryKey : ["user"]
            })

            queryClient.invalidateQueries({
                queryKey : ["post", postId]
            })
        },

        onError : (error) => {
            error.response.data.errors
        }
    })

    const unlikeMutation = useMutation({
        mutationFn : postApi.unlikePost,

        onSuccess : () => {

            likePostRef.current = !(likePostRef.current)
            dislikePostRef.current = !(dislikePostRef.current)

            toast.success("Removed Like From Post")

            queryClient.invalidateQueries({
                queryKey : ["user"]
            })

            queryClient.invalidateQueries({
                queryKey : ["post", postId]
            })
        },

        onError : (error) => {
            error.response.data.errors
        }
    })

    const undislikeMutation = useMutation({
        mutationFn : postApi.undislikePost,

        onSuccess : () => {

            dislikePostRef.current = !(dislikePostRef.current)
            likePostRef.current = !(likePostRef.current)

            toast.success("Removed Dislike From Post")

            queryClient.invalidateQueries({
                queryKey : ["user"]
            })

            queryClient.invalidateQueries({
                queryKey : ["post", postId]
            })
        },

        onError : (error) => {
            error.response.data.errors
        }
    })

    const [video, setVideo] = useState()

    const {data : progress, isFetched : progressFetched, isLoading : progressLoading} = useQuery({
        queryKey : ["progress", postId],

        queryFn : async () => {
            try {
                const res = await postApi.getPostWatchHistory(postId);
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        }
    })

    const createProgressMutation = useMutation({
        mutationFn : postApi.createWatchHistory,

        onSuccess : () => {
            queryClient.invalidateQueries({
                queryKey : ["history", user.id]
            })
        },

        onError : (error) => {
            error.response.data.errors
        }
    })

    const saveProgressMutation = useMutation({
        mutationFn : postApi.updateWatchHistory,

        onSuccess : () => {
            queryClient.invalidateQueries({
                queryKey : ["progress", postId]
            })
        },

        onError : (error) => {
            error.response.data.errors
        }
    })

    const sessionViewCounted = useRef(false)

    const sessionId = useRef(crypto.randomUUID())

    const updateViewMutation = useMutation({
        mutationFn : postApi.updatePostViews,

        onSuccess : (data) => {
            post.viewCount = post?.viewCount + 1;
            
            if(sessionId.current == data?.data?.data?.sessionId){
                sessionViewCounted.current = true
            }
        },

        onError : (error) => {
            error.response.data.errors
        }
    })

    useEffect(() => {
        try {
            watchLaterRef.current = post?.addedToWatchLater
            likePostRef.current = post?.isPostLiked
            dislikePostRef.current = post?.isPostDisliked
            subscribeRef.current = post?.isSubscribed
            if(progressFetched == true && progress == null){
                createProgressMutation.mutateAsync(postId);
            } else {
                return;
            }
        } catch (error) {
            throw error;
        }
    }, [isSuccess])

    useEffect(() => {
        if(!video){
            console.log('Video Is Loading...')
            return;
        }

        if(progress){
            video.currentTime = progress?.progress;
        }

        const saveProgress =  async () => {
            const data = {
                postId : postId,
                progress : video.currentTime,
                duration : video.duration,
                completed : video.ended
            }
            
            try {
                if(progress !== null){
                    await saveProgressMutation.mutateAsync(data);
                }
            } catch (error) {
                throw error;
            }
        }

        const interval = setInterval(() => {
            if(!video.ended && !video.paused){
                saveProgress();
            }
        }, 5000)

        const handlePause = () => {
            saveProgress();
        }

        const handleEnded = () => {
            saveProgress();
            sessionId.current = crypto.randomUUID()
            sessionViewCounted.current = false
            video.currentTime = 0
            video.play()
            
        }

        const updateView = () => {
            const data = {
                sessionId : sessionId.current,
                postId : postId
            }
            
            try {
                updateViewMutation.mutateAsync(data);
            } catch (error) {
                throw error;
            }
        }

        video?.addEventListener("pause", handlePause)
        video?.addEventListener("ended", handleEnded)
        video?.addEventListener("timeupdate", () => {
            const threshold = (video.currentTime / video.duration) * 100;
            if(threshold >= 40 && sessionViewCounted.current == false){
                updateView();
                sessionViewCounted.current = true;
            }
        });

        return () => {
            clearInterval(interval);
            video?.removeEventListener("pause", handlePause)
            video?.removeEventListener("ended", handleEnded)
            video?.removeEventListener("timeupdate", updateView)
        }
    }, [video])

    const addToWatchLaterMutation = useMutation({
        mutationFn : playlistApi.addToWatchLater,

        onSuccess : () => {

            watchLaterRef.current = (!(watchLaterRef.current))

            toast.success("Added To Watch Later!!!")

            queryClient.invalidateQueries({
                queryKey : ["user"]
            })

            queryClient.invalidateQueries({
                queryKey : ["post", postId]
            })
        },

        onError : () => {
            toast.error("Failed To Add To Watch Later")
        }
    })

    const removeFromWatchLaterMutation = useMutation({
        mutationFn : playlistApi.removeFromWatchLater,

        onSuccess : () => {

            watchLaterRef.current = (!(watchLaterRef.current))

            toast.success("Removed From Watch Later")

            queryClient.invalidateQueries({
                queryKey : ["user"]
            })

            queryClient.invalidateQueries({
                queryKey : ["post", postId]
            })
        },

        onError : (error) => {
            toast.error("Failed To Process Query")
        }
    })

    const [isPlaylistOpen, setIsPlaylistOpen] = useState(false)

    if(isLoading || progressLoading){
        return <Loading text={"Post"}/>
    }

    return (
        <>
        <div className="p-2 grid grid-cols-[70%_30%] h-full">
            <div id="post" className="w-full p-2 rounded border h-full border-gray-400 overflow-scroll scrollbar-none">
                <div className="mt-4">
                    <div className="w-full flex justify-center bg-black rounded-xl">
                        <VideoPlayer videoUrl={post?.video} thumbnailUrl={post?.thumbnail} videoRef={setVideo}/>
                    </div>

                    <div className="mt-2 p-2 text-2xl">
                        {post && post?.title}
                    </div>

                    <div className="flex mt-4">
                        <div className="flex justify-center items-center w-max">
                            <div className="mr-2">
                                <Icon src={post?.user?.avatar} alt="Avatar" className="h-16 w-24"/>
                            </div>

                            <div>
                                <div>
                                    {post && post?.user?.username}
                                </div>

                                <div className="w-max">
                                    {post && post?.subscriberCount} Subscribers
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-evenly items-center w-full">
                            <div>
                                {user?.id === post?.owner ? "" : subscribeRef.current ? <Button className={unsubscribeMutation.isPending && `text-gray-400`} onClick={() => unsubscribeMutation.mutate(post?.owner)}>Subscribed</Button> : <Button className={subscribeMutation.isPending && `text-gray-400`} onClick={() => subscribeMutation.mutate(post?.owner)} disabled={subscribeMutation.isPending}>Subscribe</Button>}
                            </div>

                            <div>
                                {likePostRef.current ? <Button className={unlikeMutation.isPending && `text-gray-400`} onClick={() => unlikeMutation.mutate(postId)} disabled={unlikeMutation.isPending}>Liked</Button> : <Button className={likeMutation.isPending && `text-gray-400`} onClick={() => likeMutation.mutate(postId)} disabled={likeMutation.isPending}>Like</Button>}
                            </div>

                            <div>
                                {dislikePostRef.current ? <Button className={undislikeMutation.isPending && `text-gray-400`} onClick={() => undislikeMutation.mutate(postId)} disabled={undislikeMutation.isPending}>Disliked</Button> : <Button className={dislikeMutation.isPending && `text-gray-400`} onClick={() => dislikeMutation.mutate(postId)} disabled={dislikeMutation.isPending}>Dislike</Button>}
                            </div>

                            <div>
                                <ShareBtn id={postId}/>
                            </div>

                            <div>
                                {watchLaterRef.current ? <Button className={removeFromWatchLaterMutation.isPending && `text-gray-400`} onClick={() => removeFromWatchLaterMutation.mutate(postId)} disabled={removeFromWatchLaterMutation.isPending}>Remove From Watch Later</Button> : <Button className={addToWatchLaterMutation.isPending && `text-gray-400`} onClick={() => addToWatchLaterMutation.mutate(postId)} disabled={addToWatchLaterMutation.isPending}>Add To Watch Later</Button>}
                            </div>

                            <div className="hover:bg-hover border-b pl-2 pr-2 rounded-xl p-1">
                                <AddToPlaylistPopup addedToPlaylists={post.addedToPlaylist} postId={postId}/>
                            </div>

                            <div>
                                <Button onClick={() => navigate(`/editPost/${postId}`)}>Edit Post</Button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-4 bg-background-1 p-4">
                    <div>
                        <div className="flex justify-between">
                            <div>
                                Views : {post?.viewCount}
                            </div>

                            <div>
                                Likes : {post?.likeCount}
                            </div>

                            <div>
                                Dislikes : {post?.dislikeCount}
                            </div>

                            <div>
                                Uploaded On : {post && post?.createdAt.split("T")[0]}
                            </div>
                        </div>
                    </div>

                    <div className="mt-4">
                        Description : {post && post?.description == null ? "No Description" : post?.description}
                    </div>
                </div>
            </div>

            <div className="border border-gray-400 p-2 rounded ml-2 h-full">
                <div className="flex justify-center">
                    <div>
                        More Posts From {post?.user?.username}
                    </div>

                    <div>
                        
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

export default Post