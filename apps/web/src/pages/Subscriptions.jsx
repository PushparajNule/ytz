import { NavLink } from "react-router"
import Icon from "../components/Icon"
import { useAuth } from "../features/AuthContext"
import postApi from "../api/post.api"
import { useQuery } from "@tanstack/react-query"
import { Loading, PostCard } from "../components"

function Subscription(){

    const {user} = useAuth()

    const subscriptions = user?.subscribedTo

    const {data : posts, isLoading} = useQuery({
        queryKey : ["postsBySubs"],
        queryFn : async () => {
            try {
                const res = await postApi.getAllPostsBySubs()
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        }
    })

    if(isLoading){
        return <Loading/>
    }

    return (
        <div>
            <div className="flex overflow-scroll scrollbar-none p-2 rounded border border-gray-400">
                {user && subscriptions?.map((channel) => (
                    <NavLink to={`/${channel?.channel?.username}/channel`} key={channel?.channelId}>
                        <div className="pl-4">
                            <div className="hover:border-2 hover:border-gray-400 border-2 border-black rounded-full">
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
                <div className="grid grid-cols-3 gap-10">
                    {posts && posts.map((post) => (
                    <div key={post?.id} >
                        <PostCard src={post?.thumbnail} title={post?.title} avatar={post?.user?.avatar} owner={post?.user?.username} to={`/post/${post?.id}`} views={post?.views.length} />
                    </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Subscription