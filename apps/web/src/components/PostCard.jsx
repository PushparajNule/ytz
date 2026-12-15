import { NavLink } from 'react-router'
import Icon from './Icon'
import { useState } from 'react'
import ListPopup from './ListPopup'

function PostCard({src, alt="Thumbnail", title, avatar, owner, to, views, postId, className = "h-80 w-130"}){

    const [modal, setModal] = useState(false)

    return (
        <div className='flex justify-end items-end'>
            <div className='w-max mt-2 p-2 rounded-xl border border-background-main hover:border hover:border-gray-400'>
                <NavLink to={to}>
                    <div>
                        <Icon src={src} alt={alt} className={`${className} rounded-sm`}/>
                    </div>
                </NavLink>

                <div className='mt-2'>
                    <div className='flex items-center'>
                        <div className='mr-2'>
                            <Icon src={avatar} alt='avatar' className='h-10 w-12'/>
                        </div>

                        <div className='w-full'>
                            <div>
                                <div>
                                    {title}
                                </div>
                            </div>

                            <div className='flex text-sm text-gray-500 justify-between'>
                                <div className='flex'>
                                    <div className='pr-1'>
                                        {owner} ~
                                    </div>

                                    <div>
                                        {views} Views
                                    </div>
                                </div>

                                <div>
                                    <button className='hover:cursor-pointer hover:bg-hover text-white pl-2 pr-2 rounded-full' onClick={() => setModal(!modal)}>
                                    :
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={`${!modal && "hidden"} text-gray-400 fixed top-[40%] w-[15%] h-min bg-background-1 p-4 rounded-xl border border-background-1 hover:border hover:border-gray-400`}>
                {modal && <ListPopup onClose={() => setModal(!modal)} isOpen={modal} owner={owner} postId={postId}/>}
            </div>
        </div>
    )
}

export default PostCard