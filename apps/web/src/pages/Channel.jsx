import { useQuery } from "@tanstack/react-query";
import subsApi from "../api/subs.api";
import Icon from "../components/Icon"
import { NavLink, Outlet, useParams } from "react-router"
import { useAuth } from "../features/AuthContext.jsx";
import Loading from "../components/Loading.jsx";

function Channel() {

    const {user : loggedUser, isLoading} = useAuth()

    const {username} = useParams()

    const isOwner = loggedUser?.username == username

    const {data : user, isLoading : channelLoading} = useQuery({
        queryKey : ["channel", username],
        queryFn : async () => {
            try {
                const res = await subsApi.getChannel(username)
                return res?.data?.data
            } catch (error) {
                throw error;
            }
        }
    })

    if(isLoading || channelLoading){
        return <Loading />
    }

    return (
        <div>
            {user?.coverImage && <div className="w-full h-[50vh] p-2">
                <Icon src={user?.coverImage} alt="CoverImage" className="w-full h-full rounded-xl" />
            </div>}

            <div className="flex mt-4">
                <div className="flex w-1/4 justify-center">
                    <Icon src={user?.avatar} className="w-50 h-50"/>
                </div>

                <div className="w-full">
                    <div className="w-full text-6xl">
                        {user?.username}
                    </div>

                    <div className="w-full mt-2">
                        {user?.subscriberCount} Subscribers
                    </div>

                    <div className="w-full mt-2">
                        {user?.description || "No Description"}
                    </div>
                </div>
            </div>

            <div className="mt-4 p-2 text-xl flex justify-evenly">
                <NavLink to={`/${user?.username}/channel/playlists`} className={`border-b rounded-xl pl-4 pr-4 hover:bg-hover p-2`}>
                    PlayLists
                </NavLink>

                <NavLink to={`/${user?.username}/channel/my-posts`} className={`border-b rounded-xl pl-4 pr-4 hover:bg-hover p-2`}>
                    Posts
                </NavLink>

                {isOwner && <NavLink to={`/${user?.username}/channel/liked-posts`} className={`border-b rounded-xl pl-4 pr-4 hover:bg-hover p-2`}>
                    Liked Posts
                    </NavLink>}

                {isOwner && <NavLink to={`/settings/update-account`} className={`border-b rounded-xl pl-4 pr-4 hover:bg-hover p-2`}>
                    Edit Channel
                    </NavLink>}
            </div>

            <div className="mt-4 border-t">
                <Outlet/>
            </div>
        </div>
    )
}

export default Channel;