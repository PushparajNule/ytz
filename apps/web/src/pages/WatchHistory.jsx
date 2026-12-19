import { useAuth } from "../features/AuthContext";
import { useQuery } from "@tanstack/react-query";
import postApi from "../api/post.api";
import { Loading } from "../components";
import { PostCard } from "../components";

function WatchHistory(){

    const {user, isLoading} = useAuth()

    const {data : history, isLoading : historyLoading} = useQuery({
        queryKey : ["history", user.id],

        queryFn : async () => {
            try {
                const res = await postApi.getWatchHistory()
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        }
    })

    if(historyLoading || isLoading){
        return <Loading />
    }

    return (
        <div className="h-full w-full p-4">
            <div className="text-xl">
                Watch History
            </div>

            <div className="grid grid-cols-4 gap-2.5">
                {history && history.map((post) => (
                    <div key={post.postId}>
                        <PostCard src={post.post.thumbnail} title={post.post.title} avatar={post.post.user.avatar} owner={post.post.user.username} to={`/post/${post.postId}`} views={post.post.views.length} postId={post.postId} className="h-60 w-100"/>
                    </div>
                ))}
            </div>

            {history.length == 0 && <div className="h-full p-4 mb-6 flex justify-center items-center text-2xl">You Have No Watch History</div>}
        </div>
    )
}

export default WatchHistory