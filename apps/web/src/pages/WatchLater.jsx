import { useAuth } from "../features/AuthContext";
import { useQuery } from "@tanstack/react-query";
import postApi from "../api/post.api";
import { Loading } from "../components";
import { PostCard } from "../components";

function WatchLater(){

    const {user, isLoading} = useAuth()

    const {data : watchLater, isLoading : watchLaterLoading} = useQuery({
        queryKey : ["watchLater", user.id],

        queryFn : async () => {
            try {
                const res = await playlistApi.getWatchLater(user.id)
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        }
    })

    if(isLoading || watchLaterLoading){
        return <Loading/>
    }

    return (
        <div className="p-4 h-full w-full">
            <div className="text-xl">
                Watch Later
            </div>

            <div className="grid grid-cols-4 overflow-hidden gap-2.5">
                {watchLater && watchLater.map((post) => (
                    <div key={post.postId}>
                        <PostCard src={post.post.thumbnail} title={post.post.title} avatar={post.user.avatar} owner={post.user.username} to={`/post/${post.postId}`} views={post.post.views.length} postId={post.postId} className="h-60 w-100" />
                    </div>
                ))}
            </div>
                
            {watchLater.length == 0 && <div className="h-full p-4 mb-6 flex justify-center items-center text-2xl">You Have No Posts Added In Watch Later</div>}
        </div>
    )
}

export default WatchLater