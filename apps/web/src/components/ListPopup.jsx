import { useEffect } from "react"
import Button from "./Button"
import { useAuth } from "../features/AuthContext"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import playlistApi from "../api/playlist.api"
import { Popover } from "@base-ui/react"

function ListPopup({owner, postId}){

  const {user} = useAuth()

  const isOwner = owner == user.username

  const queryClient = useQueryClient()

  const addToWatchLaterMutation = useMutation({
        mutationFn : playlistApi.addToWatchLater,

        onSuccess : () => {
            queryClient.invalidateQueries({
                queryKey : ["user"]
            })

            queryClient.invalidateQueries({
                queryKey : ["post", postId]
            })
        },

        onError : (error) => {
            error.response.data.errors
        }
    })

  return (
    <Popover.Root>
      <Popover.Trigger openOnHover={true} className={`text-2xl text-gray-400 hover:text-white pl-2 pr-2 rounded-xl`}>
        :
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner align="end">
          <Popover.Popup className={`bg-background-1 p-4 rounded-xl border border-background-1 hover:border-gray-400`}>
            <Popover.Description className={`text-gray-400`}>
              <div className="p-2  hover:text-white rounded">Edit Post</div>
              <div className="p-2  hover:text-white rounded">Add To Watch Later</div>
              <div className="p-2  hover:text-white rounded">Add To Playlist</div>
            </Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}

export default ListPopup