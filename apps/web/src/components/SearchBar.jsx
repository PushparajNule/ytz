import { useEffect, useState } from "react"
import Button from "./Button"
import { useNavigate } from "react-router"

const useDebounce = (value, delay = 200) => {
    const [debounceValue, setDebounceValue] = useState(value)

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounceValue(value)
        }, delay)
        
        return () => {
            clearTimeout(timer)
        }
    }, [value, delay])
    
    return debounceValue;
}

function SearchBar(){

    const [query, setQuery] = useState("")
    const debounceQuery = useDebounce(query)

    const navigate = useNavigate()

    const search = () => {
        navigate(`/search?q=${debounceQuery}`)
    }

    return (
        <div className="flex">
            <div>
                <input type="text" className="border border-gray-400 hover:border-gray-200 p-1 rounded-xl text-center" placeholder="Search..." value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key == 'Enter' && navigate(`/search?q=${debounceQuery}`)}/>
            </div>

            <div>
                <Button className="border border-gray-400 rounded=xl ml-2" onClick={() => search()}>Q</Button>
            </div>
        </div>
    )
}

export default SearchBar