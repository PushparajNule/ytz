import { useQuery } from "@tanstack/react-query";
import postApi from "../api/post.api";
import { Loading, PostCard } from "../components";
import { useParams } from "react-router";
import subsApi from "../api/subs.api";
import { useAuth } from "../features/AuthContext";

function MyPosts() {

    const {user} = useAuth()
    const {username} = useParams()

    const isOwner = (user.username == username)

    const {data : posts, isLoading} = useQuery({
        queryKey : ["posts", username],

        queryFn : async () => {
            try {
                if(isOwner){
                    const res = await postApi.getAllPostsByUser(user.id)
                    return res?.data?.data;
                } else {
                    const user = await subsApi.getChannel(username)
                    const res = await postApi.getAllPubllicPostsByUser(user?.data?.data?.id)
                    return res?.data?.data;
                }
            } catch (error) {
                throw error;
            }
        }
    })

    if(isLoading){
        return <Loading text={"Posts"}/>
    }

    if(posts.length == 0){
        return <div className="h-full flex justify-center items-center text-2xl">No Posts Uploaded Yet...</div>
    }

    return (
        <>
        <div className="grid grid-cols-4 gap-2 p-2">
            {posts && posts.map((post) => (
                <div key={post?.id}>
                    <PostCard src={post?.thumbnail} alt={post?.title} title={post?.title} owner={post?.user?.username} avatar={post?.user?.avatar} to={`/post/${post?.id}`} views={post?.views.length} postId={post?.id} className={`h-60 w-100`} />
                </div>
            ))}
        </div>
        </>
    )
}

export default MyPosts