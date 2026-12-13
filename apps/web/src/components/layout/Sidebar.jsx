import { NavLink } from "react-router";
import { useAuth } from "../../features/AuthContext";

function Sidebar(){

    const {user, isLoading} = useAuth()

    if(isLoading){
        return <></>
    }

    return (
        <>
            <div className="w-max h-full p-2 border-r border-gray-400">
                <div>
                    <NavLink to={"/home"}> Home </NavLink> 
                </div>

                <div>
                    <NavLink to={"/subscriptions"}> Subscriptions </NavLink>
                </div>

                <div>
                    <NavLink to={"/playlists"}> Playlists </NavLink>
                </div>

                <div>
                    <NavLink to={`/${user?.username}/account`}> Account </NavLink>
                </div>

                <div>
                    <NavLink to={"/settings"}> Settings </NavLink>
                </div>
            </div>
        </>
    )
}

export default Sidebar;