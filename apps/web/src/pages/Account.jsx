import { useAuth } from "../features/AuthContext"
import Icon from "../components/Icon"
import { NavLink } from "react-router"
import { useQuery } from "@tanstack/react-query"
import postApi from "../api/post.api"
import Loading from "../components/Loading"
import { Button, PlaylistCard, PostCard } from "../components"
import playlistApi from "../api/playlist.api"

function Account(){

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

    const {data : playlists, isLoading : playlistsLoading} = useQuery({
        queryKey : ["playlists", user.username],

        queryFn : async () => {
            try {
                const res = await playlistApi.getAllPlaylistsByUser(user.id)
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        }
    })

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

    const {data : likedPosts, isLoading : likedPostsLoading} = useQuery({
        queryKey : ["likedPosts", user.id],

        queryFn : async () => {
            try {
                const res = await postApi.getAllLikedPostsByUser()
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        }

    })

    if(isLoading || historyLoading || playlistsLoading || watchLaterLoading || likedPostsLoading){
        return <Loading />
    }

    return (
        <div className="h-full pl-2 pr-2">
            <div className="p-2 flex mt-2 pb-4 border-b border-gray-400">
                <div className="w-1/12 flex items-center justify-center mr-6">
                    <Icon src={user?.avatar} className="w-30 h-30"/>
                </div>

                <div className="flex items-center justify-start w-full">
                    <div>
                        <p className="text-2xl">
                            {user?.username}
                        </p>
                    
                        <div>
                            <p className="text-sm text-gray-400">
                                {user?.subscriberCount} Subscribers
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-400 hover:text-gray-300">
                                <NavLink to={`/${user?.username}/channel`}>
                                    view channel
                                </NavLink>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-2">
                <div className="border-b pt-4 border-gray-400">
                    <div className="flex justify-between">
                        <div className="text-xl">
                            History
                        </div>

                        <div>
                            <NavLink to={`/${user.username}/account/history`}>
                                <Button>See All</Button>
                            </NavLink>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 max-h-85 overflow-hidden gap-2.5">
                        {history && history.map((post) => (
                            <div key={post.postId}>
                                <PostCard src={post.post.thumbnail} title={post.post.title} avatar={post.post.user.avatar} owner={post.post.user.username} to={`/post/${post.postId}`} postId={post.postId} views={post.post.views.length} className="h-60 w-100"/>
                            </div>
                        ))}
                    </div>
                        {history.length == 0 && <div className="h-full p-4 mb-6 flex justify-center items-center text-2xl">You Have No Watch History</div>}
                </div>

                <div className="border-b pb-4 pt-4 border-gray-400">
                    <div className="flex justify-between">
                        <div className="text-xl">
                            Playlists
                        </div>

                        <div>
                            <NavLink to={`/${user.username}/account/playlists`}>
                                <Button>See All</Button>
                            </NavLink>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 max-h-90 overflow-hidden gap-2.5">
                        {playlists && playlists.map((playlist) => (
                            <div key={playlist.id}>
                                <PlaylistCard src={playlist.items[0].post.thumbnail} to={`/playlist/${playlist.id}`} title={playlist.title} status={playlist.status} totalVids={playlist.items.length}/>
                            </div>
                        ))}
                    </div>
                        {playlists.length == 0 && <div className="h-full p-4 mb-6 flex justify-center items-center text-2xl">You Have No Playlists</div>}
                </div>

                <div className="border-b pb-4 pt-4 border-gray-400">
                    <div className="flex justify-between">
                        <div className="text-xl">
                            Watch Later
                        </div>

                        <div>
                            <NavLink to={`/${user.username}/account/watchLater`}>
                                <Button>See All</Button>
                            </NavLink>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 max-h-90 overflow-hidden gap-2.5">
                        {watchLater && watchLater.map((post) => (
                            <div key={post.postId}>
                                <PostCard src={post.post.thumbnail} title={post.post.title} avatar={post.user.avatar} owner={post.user.username} to={`/post/${post.postId}`} views={post.post.views.length} postId={post.postId} className="h-60 w-100" />
                            </div>
                        ))}
                    </div>
                        {watchLater.length == 0 && <div className="h-full p-4 mb-6 flex justify-center items-center text-2xl">You Have No Posts Added In Watch Later</div>}
                </div>

                <div className="pb-4 pt-4">
                    <div className="flex justify-between">
                        <div className="text-xl">
                            Liked Posts
                        </div>

                        <div>
                            <NavLink to={`/${user.username}/account/likedPosts`}>
                                <Button>See All</Button>
                            </NavLink>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 max-h-80 overflow-hidden gap-2.5">
                        {likedPosts && likedPosts.map((post) => (
                            <div key={post.post.id}>
                                <PostCard src={post.post.thumbnail} title={post.post.title} avatar={post.post.user.avatar} owner={post.post.user.username} to={`/post/${post.post.id}`} postId={post.post.id} views={post.post.views.length} className="h-60 w-100" />
                            </div>
                        ))}
                    </div>
                        {likedPosts.length == 0 && <div className="h-full p-4 mb-6 flex justify-center items-center text-2xl">You Have No Liked Posts</div>}
                </div>
            </div>
        </div>
    )
}

export default Account