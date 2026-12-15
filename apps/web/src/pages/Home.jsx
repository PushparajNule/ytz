import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { useAuth } from "../features/AuthContext"
import postApi from "../api/post.api"
import { Loading, PostCard } from "../components"
import { useEffect, useRef } from "react"

function Home(){

    const {user, isLoading} = useAuth()

    const {data, hasNextPage, fetchNextPage, isFetchingNextPage, isLoading : postLoading} = useInfiniteQuery({
        queryKey : ["posts"],
        
        queryFn : async ({pageParam}) => {
            try {
                const res = await postApi.getAllPosts(pageParam);
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        },

        initialPageParam : null,
        
        getNextPageParam : (lastPage) => { 
            if(lastPage && lastPage.posts.length != 0) return lastPage.nextCursor;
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
    }, [hasNextPage, fetchNextPage, isFetchingNextPage, isLoading, postLoading])

    if(isLoading || postLoading){
        return <Loading />
    }

    return (
        <>
            <div className="max-h-[90vh]">
                <div className="grid grid-cols-3 gap-8 p-2 overflow-scroll scrollbar-none">
                    {posts && posts.map((page) => (
                        page.map((post) => (
                            <div key={post?.id}>
                                <PostCard src={post?.thumbnail} alt={post?.title} title={post?.title} owner={post?.user?.username} avatar={post?.user?.avatar} to={`/post/${post?.id}`} views={post?._count.views} postId={post?.id}/>
                            </div>
                        ))
                    ))}
                </div>
                <div className="p-4" ref={observerRef}>
                    {isFetchingNextPage && <Loading/>}
                </div>
            </div>
        </>
    )
}

export default Home;