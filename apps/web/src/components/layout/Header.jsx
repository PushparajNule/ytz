import { NavLink } from "react-router";
import Button from "../Button";
import Icon from "../Icon";
import Logo from "../Logo";
import SearchBar from "../SearchBar";
import { useAuth } from "../../features/AuthContext.jsx";

function Header(){

    const {user, isLoading} = useAuth()

    if(isLoading){
        return <div className="flex justify-center items-center">Loading...</div>
    }

    return (
        <>
            <div className="flex p-2 justify-between border items-center">
                <div>
                    <Logo/>
                </div>

                <div className="flex w-[50%] justify-between items-center">
                    <div className="">
                        <div className="border rounded-2xl p-1 pl-6 pr-6">
                            <SearchBar/>
                        </div>
                    </div>

                    <div className="flex w-[20%] justify-between items-center">
                        <div className="border rounded-2xl p-1 pl-2 pr-2">
                            <NavLink to={"/createPost"}>
                                <Button> + Create</Button>
                            </NavLink>
                        </div>

                        <div className="flex items-center">
                            <NavLink to={`/${user?.username}/account`}>
                                {user && <Icon src={user?.avatar} className="w-10 h-10"/>}
                            </NavLink>
                            {!user && <div>
                                    <NavLink to={"/signup"}>
                                        SignUp
                                    </NavLink>
                                    /
                                    <NavLink to={"/login"}>
                                        Login
                                    </NavLink>
                                </div>}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header;