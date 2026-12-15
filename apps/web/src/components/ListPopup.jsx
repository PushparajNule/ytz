import { useEffect } from "react"
import Button from "./Button"
import { useAuth } from "../features/AuthContext"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import playlistApi from "../api/playlist.api"

function ListPopup({onClose, isOpen, owner, postId}){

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

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = 'visible'
    }
  }, [onClose, isOpen])

  return (
    <div>
      <div className="flex justify-between items-center border-b pb-2">
        <div>
          Post Options
        </div>

        <div>
          <Button onClick={() => onClose()}>
            Close
          </Button>
        </div>
      </div>

      <div>
        {isOwner && <div className="mt-2 p-2 hover:bg-hover rounded-xl">
          Edit Post
        </div>}

        <div className="mt-2 p-2 hover:bg-hover rounded-xl">
          <button className="hover:cursor-pointer">Add To Watch Later</button>
        </div>

        <div className="mt-2 p-2 hover:bg-hover rounded-xl">
          Add To Playlist
        </div>
      </div>
    </div>
  )
}

export default ListPopup