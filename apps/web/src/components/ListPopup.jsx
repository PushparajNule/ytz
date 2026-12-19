import { NavLink } from "react-router";
import { useAuth } from "../features/AuthContext"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import playlistApi from "../api/playlist.api"
import { Popover } from "@base-ui/react"
import { useAppToast } from "../hooks/useAppToast";
import AddToPlaylistPopup from "./AddToPlaylistPopup";

function ListPopup({owner, postId}){

  const {user} = useAuth()

  const toast = useAppToast()

  const isOwner = owner == user.username

  const queryClient = useQueryClient()

  const addToWatchLaterMutation = useMutation({
    mutationFn : playlistApi.addToWatchLater,

    onMutate : () => {
      toast.success("Adding To Watch Later...")
    },

    onSuccess : () => {
        toast.success("Added To Watch Later!!!")

        queryClient.invalidateQueries({
            queryKey : ["user"]
        })

        queryClient.invalidateQueries({
            queryKey : ["post", postId]
        })

      },
      
      onError : (error) => {
        toast.error("Failed To Add In Watch Later")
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
            <Popover.Description render={<div/>} className={`text-gray-400`}>
              {isOwner && <div className="p-2  hover:text-white rounded">
                <NavLink to={`/editPost/${postId}`}>Edit Post</NavLink>
              </div>}
              <div className="p-2  hover:text-white rounded">
                <button onClick={() => addToWatchLaterMutation.mutate(postId)} disabled={addToWatchLaterMutation.isPending}>Add To Watch Later</button>
              </div>
              <div className="p-2  hover:text-white rounded">
                <AddToPlaylistPopup postId={postId} />
              </div>
            </Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}

export default ListPopup