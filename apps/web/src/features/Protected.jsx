import { Navigate, Outlet } from "react-router"
import { useAuth } from "./AuthContext"
import { Loading } from "../components"

function Protected(){

    const {user, isLoading, isError} = useAuth()

    if(isLoading){
        return <Loading />
    }

    if(isError){
        return (<div className="h-full flex justify-center items-center text-2xl">Login To Access Full Features...</div>)
    }

    if(!user){
        return <Navigate to={`/login`}/>
    }

    return (
        <>
            <Outlet/>
        </>
    )
}

export default Protected