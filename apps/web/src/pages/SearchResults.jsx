import { useQuery } from "@tanstack/react-query"
import Loading from "../components/Loading"
import PostCard from "../components/PostCard"
import postApi from "../api/post.api"
import { useSearchParams } from "react-router"

function SearchResults(){

    const [searchParams] = useSearchParams()

    const {data, isLoading} = useQuery({
        queryKey : ["search", searchParams.get('q')],

        queryFn : async () => {
            try {
                const res = await postApi.search(searchParams.get('q'))
                return res?.data?.data;
            } catch (error) {
                throw error;
            }
        }
    })

    if(isLoading){
        return <Loading/>
    }

    console.log(data)

    return (
        <div className="w-full h-full p-2 flex justify-center">
            <div className="w-[90%] flex flex-wrap justify-center">
                {data && data.posts.map((post) => (
                    <div key={post.id} className="h-max">
                        <PostCard src={post.thumbnail} title={post.title} avatar={post.avatar} owner={post.username} to={`/post/${post.id}`} views={post.views} className={`h-100 w-170`}/>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SearchResults