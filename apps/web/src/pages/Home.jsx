import { useQuery } from "@tanstack/react-query"
import { useAuth } from "../features/AuthContext"
import postApi from "../api/post.api"
import { Loading, PostCard } from "../components"

function    Home(){

    const {user, isLoading} = useAuth()

    const {data : posts, isLoading : postLoading} = useQuery({
        queryKey : ["posts"],
        queryFn : async () => {
            try {
                const res = await postApi.getAllPosts()
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        }
    })

    if(isLoading || postLoading){
        return <Loading />
    }

    return (
        <>
            <div className="grid grid-cols-3 gap-8 p-2 overflow-scroll scrollbar-none max-h-[90vh]">
                {posts && posts.map((post) => (
                    <div key={post?.id}>
                        <PostCard src={post?.thumbnail} alt={post?.title} title={post?.title} owner={post?.user?.username} avatar={post?.user?.avatar} to={`/post/${post?.id}`} views={post?.views.length}/>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Home;