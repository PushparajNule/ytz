import { NavLink } from "react-router"
import Icon from "../components/Icon"
import { useAuth } from "../features/AuthContext"
import postApi from "../api/post.api"
import { useInfiniteQuery } from "@tanstack/react-query"
import { Loading, PostCard } from "../components"
import { useEffect, useRef } from "react"

function Subscription(){

    const {user} = useAuth()

    const subscriptions = user?.subscribedTo

    const {data, isLoading, hasNextPage, fetchNextPage, isFetchingNextPage} = useInfiniteQuery({
        queryKey : ["postsBySubs"],
        queryFn : async ({pageParam}) => {
            try {
                const res = await postApi.getAllPostsBySubs(pageParam)
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        },
        initialPageParam : null,
        getNextPageParam : (lastPage) => {
            if(lastPage?.posts?.length != 0) return lastPage.nextCursor;
        }
    })

    const posts = data?.pages.map((page) => page.posts.map((post) => post))
    
    const observerRef = useRef()

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if(entry.isIntersecting && hasNextPage){
                    fetchNextPage()
                }
            },
            {
                rootMargin : '800px'
            }
        )

        if(observerRef.current) observer.observe(observerRef.current)

        return () => {
            observer.disconnect()
        }
    }, [hasNextPage, isFetchingNextPage, isLoading, fetchNextPage])

    if(isLoading){
        return <Loading/>
    }

    if(posts == 0){
        return <div className="h-full flex justify-center items-center text-2xl">You Have No Subscriptions...</div>
    }

    return (
        <div>
            <div className="flex overflow-scroll scrollbar-none p-2 border-b border-hover">
                {user && subscriptions?.map((channel) => (
                    <NavLink to={`/${channel?.channel?.username}/channel`} key={channel?.channelId}>
                        <div className="pl-4">
                            <div className="hover:border-2 hover:border-gray-400 border-2 border-background-main rounded-full">
                                <Icon src={channel?.channel?.avatar} className="w-20 h-20"/>
                            </div>

                            <div className="flex justify-center">
                                {channel?.channel?.username}
                            </div>
                        </div>
                    </NavLink>
                ))}
            </div>

            <div className="p-4 rounded max-h-[78vh] overflow-scroll scrollbar-none ">
                <div>
                    <div className="grid grid-cols-3 gap-10">
                        {posts && posts.map((page) => (
                            page.map((post) =>     
                                <div key={post?.id} >
                                    <PostCard src={post?.thumbnail} title={post?.title} postId={post.id} avatar={post?.user?.avatar} owner={post?.user?.username} to={`/post/${post?.id}`} views={post?._count?.views} />
                                </div>
                            )
                        ))}
                    </div>
                    <div ref={observerRef}>
                        {isFetchingNextPage && hasNextPage && <Loading/>}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Subscription