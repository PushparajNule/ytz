import { NavLink } from 'react-router'
import Icon from './Icon'

function PostCard({src, alt="Thumbnail", title, avatar, owner, to, views, className = "h-80 w-130"}){

    return (
        <>
        <div className='w-max mt-4 hover:bg-hover p-2 rounded border border-background-main hover:border hover:border-gray-400'>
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

                            <div className=''>
                                :
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

export default PostCard