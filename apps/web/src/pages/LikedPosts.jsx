import { useQuery } from "@tanstack/react-query"
import { useAuth } from "../features/AuthContext"
import postApi from "../api/post.api"
import { Loading, PostCard } from "../components"

function LikedPosts(){

    const {user} = useAuth()

    const {data : posts, isLoading} = useQuery({
        queryKey : ["likedPosts", user?.id],
        queryFn : async () => {
            try {
                const res = await postApi.getAllLikedPostsByUser()
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        }
    })

    if(isLoading){
        return <Loading/>   
    }

    if(posts.length == 0){
        return <div className="h-full flex justify-center items-center text-2xl">You Have No Liked Posts</div>
    }
    return (
        <div className="grid grid-cols-4 gap-2 p-2">
            {posts && posts.map((post) => (
                <div key={post?.postId}>
                    <PostCard src={post?.post?.thumbnail} title={post?.post?.title} avatar={post?.post?.user?.avatar} owner={post?.post?.user?.username} to={`/post/${post?.postId}`} className="h-60 w-100" postId={post.postId} views={post?.post?.views?.length} />
                </div>
            ))}
        </div>
    )
}

export default LikedPosts