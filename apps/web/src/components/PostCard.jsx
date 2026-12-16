import { NavLink } from 'react-router'
import Icon from './Icon'
import { useState } from 'react'
import ListPopup from './ListPopup'

function PostCard({src, alt="Thumbnail", title, avatar, owner, to, views, postId, className = "h-80 w-130"}){

    const [modal, setModal] = useState(false)

    return (
        <div className=''>
            <div className='w-max mt-2 p-2 rounded-xl border border-background-main hover:border hover:border-gray-400'>
                <NavLink to={to}>
                    <div>
                        <Icon src={src} alt={alt} className={`${className} rounded-sm`}/>
                    </div>
                </NavLink>

                <div className='mt-2'>
                    <div className='flex items-center'>
                        <div className='mr-2'>
                            <Icon src={avatar} alt='avatar' className='h-12 w-14'/>
                        </div>

                        <div className='w-full flex justify-between'>
                            <div>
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

                                </div>
                            </div>

                            <div>
                                <ListPopup/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PostCard