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

    console.log(likedPosts)

    if(isLoading || historyLoading || playlistsLoading || watchLaterLoading || likedPostsLoading){
        return <Loading />
    }

    return (
        <div className="h-full pl-2 pr-2">
            <div className="p-2 flex mt-2">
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

            <div className="p-2 mt-4">
                <div>
                    <div className="flex justify-between">
                        <div className="text-xl">
                            History
                        </div>

                        <div>
                            <Button>See All</Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 max-h-90 overflow-hidden gap-3.5">
                        {history && history.map((post) => (
                            <div key={post.postId}>
                                <PostCard src={post.post.thumbnail} title={post.post.title} avatar={post.post.user.avatar} owner={post.post.user.username} to={post.postId} views={post.post.views.length} className="h-60 w-100"/>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="flex justify-between">
                        <div className="text-xl">
                            Playlists
                        </div>

                        <div>
                            <Button>See All</Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 max-h-90 overflow-hidden gap-3.5">
                        {playlists && playlists.map((playlist) => (
                            <div key={playlist.id}>
                                <PlaylistCard src={playlist.items[0].post.thumbnail} to={`/playlist/${playlist.id}`} title={playlist.title} status={playlist.status} totalVids={playlist.items.length}/>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="flex justify-between">
                        <div className="text-xl">
                            Watch Later
                        </div>

                        <div>
                            <Button>See All</Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 max-h-90 overflow-hidden gap-3.5">
                        {watchLater && watchLater.map((post) => (
                            <div key={post.postId}>
                                <PostCard src={post.post.thumbnail} title={post.post.title} avatar={post.user.avatar} owner={post.user.username} to={`/post/${post.postId}`} views={post.post.views.length} className="h-60 w-100" />
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="flex justify-between">
                        <div className="text-xl">
                            Liked Posts
                        </div>

                        <div>
                            <Button>See All</Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 max-h-90 overflow-hidden gap-3.5">
                        {likedPosts && likedPosts.map((post) => (
                            <div key={post.post.id}>
                                <PostCard src={post.post.thumbnail} title={post.post.title} avatar={post.post.user.avatar} owner={post.post.user.username} to={`/post/${post.post.id}`} views={post.post.views.length} className="h-60 w-100" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Account