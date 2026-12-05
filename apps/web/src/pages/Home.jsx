import { useQuery } from "@tanstack/react-query"
import { useAuth } from "../features/AuthContext"
import postApi from "../api/post.api"
import { PostCard } from "../components"

function Home(){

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
        return <div>Loading Posts...</div>
    }

    return (
        <>
            <div className="flex justify-center">
                {user && <h1>Welcome Back!!! {user?.username}</h1>}
            </div>

            <div className="flex flex-wrap justify-evenly">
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