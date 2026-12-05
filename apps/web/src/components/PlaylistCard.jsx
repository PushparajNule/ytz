import { NavLink } from "react-router"
import Icon from "./Icon"
import playlistImage from "../assets/video-playlist.svg"

function PlaylistCard({src=playlistImage, alt = "Playlist", to}) {

    return (
        <div className="w-max mt-4 hover:bg-gray-300 p-2 rounded">
            <NavLink to={to}>
                <div>
                    <Icon src={src} alt={alt} className='h-60 w-100 rounded-sm' />
                </div>
            </NavLink>
        </div>
    )
}

export default PlaylistCard