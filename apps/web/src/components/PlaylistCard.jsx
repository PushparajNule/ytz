import { NavLink } from "react-router"
import Icon from "./Icon"
import playlistImage from "../assets/video-playlist.svg"
import playlistIcon from "../assets/playlist.png"

function PlaylistCard({src=playlistImage, alt = "Playlist", to, title, status, totalVids}) {

    return (
        <div className="w-max mt-4 hover:bg-hover p-2 rounded-xl border border-background-main hover:border-gray-400 hover:border">
            <NavLink to={to}>
                <div>
                    <Icon src={src} alt={alt} className='h-60 w-100 rounded-sm'/>
                </div>
            </NavLink>

            <div className="flex justify-evenly mt-2 p-2">
                <div>
                        {title}
                </div>

                <div className="text-gray-400">
                    {totalVids} Videos
                </div>

                <div className="text-gray-400">
                    {status}
                </div>
            </div>
        </div>
    )
}

export default PlaylistCard