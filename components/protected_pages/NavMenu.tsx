'use client'
import Image from 'next/image'
import React, { useEffect, useMemo, useState, useTransition } from 'react'
import logo from '@/assets/Infinite_threads_logo_grey.png'
import { Bell, DoorOpen, Feather, Home, HomeIcon, Infinity, Mail, Search, User2, } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/utils/supabase/client'
import userAvatar from '@/assets/user_avatar.png'
import { User as User, UserResponse } from '@supabase/supabase-js'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '../ui/dropdown-menu'
import { useRouter } from 'next/navigation'
import { userState } from '@/contexts/user'
import { useNotificationStore } from '@/contexts/NotificationState'


const NavMenu = ({user}:{user:User|null}) => {
    const supabase = createClient()
    const {setUser} = userState((state)=>state)
    const router = useRouter()
    const userMemo = useMemo(()=>user,[user])
    const [isPending,startTransition] = useTransition()

    // Get unread count and subscription method from notification store
    const { unreadCount, subscribeToNotifications } = useNotificationStore()

    const handleLogout = async ()=>{
       startTransition(()=>{
        supabase.auth.signOut()
        .then((res)=>{
            router.push(`/sign-in`)
        })
        .catch((error)=>{
            console.log(error?.message);
        })
       })
    }

    useEffect(()=>{
        setUser(userMemo as User)
    },[userMemo])

    // Subscribe to notifications when user is available
    useEffect(() => {
        if (user?.id) {
            const unsubscribe = subscribeToNotifications(user.id)
            return () => unsubscribe()
        }
    }, [user?.id])

    return (
        <header className='sticky top-0 bottom-0 max-h-screen flex py-3 justify-center w-full flex-[0.15] lg:flex-[0.3] border-r border-r-[#2F3336] px-2'>
            <nav className='lg:w-[70%] flex flex-col'>
                <Infinity size={50} color='#e7e9ea' className='flex-[0.1]'/>
                <ul className='flex flex-col flex-1 justify-between items-center lg:items-start mt-4'>
                    <li className='text-[#e7e9ea] hover:bg-[#000] hover:opacity-60 rounded-full'><Link href={`/home`} className='flex  items-center lg:gap-x-4'><HomeIcon/> <span className='text-[#e7e9ea] hidden lg:block text-[20px] font-semibold'>Home</span></Link></li>
                    <li className='text-[#e7e9ea] hover:bg-[#000] hover:opacity-60 rounded-full'><Link href={`/home`} className='flex items-center lg:gap-x-4'><Search/> <span className='text-[#e7e9ea] hidden lg:block text-[20px] font-semibold'>Explore</span></Link></li>
                    
                    {/* Updated Notifications Link with Indicator */}
                    <li className='text-[#e7e9ea] hover:bg-[#000] hover:opacity-60 rounded-full relative'>
                        <Link href={`/notifications`} className='flex items-center lg:gap-x-4 relative'>
                            <div className='relative'>
                                <Bell />
                                {unreadCount > 0 && (
                                    <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center'>
                                        {unreadCount}
                                    </span>
                                )}
                            </div>
                            <span className='text-[#e7e9ea] hidden lg:block text-[20px] font-semibold'>Notifications</span>
                        </Link>
                    </li>

                    <li className='text-[#e7e9ea] hover:bg-[#000] hover:opacity-60 rounded-full'><Link href={`/messages`} className='flex items-center lg:gap-x-4'><Mail/> <span className='text-[#e7e9ea] hidden lg:block text-[20px] font-semibold'>Messages</span></Link></li>
                    <li className='text-[#e7e9ea] hover:bg-[#000] hover:opacity-60 rounded-full'><Link href={`/${user?.id}/${user?.user_metadata?.username}?profile=${'true'}&poster_id=${user?.id}`} className='flex items-center lg:gap-x-4'><User2/> <span className='text-[#e7e9ea] hidden lg:block text-[20px] font-semibold'>Profile</span></Link></li>
                    <li className='text-[#e7e9ea] bg-[#116466] rounded-full flex justify-center items-center p-3 w-full'><Link href={`/post`} className='font-semibold'><span className='hidden lg:block'>Post</span> <Feather className='lg:hidden'/></Link></li>
                </ul>
                
                <div className='flex-[0.3] h-full flex flex-col justify-end cursor-pointer items-center lg:items-start'>
                    <DropdownMenu>
                        <DropdownMenuTrigger className='w-fit flex items-center lg:gap-x-2 hover:bg-[#000] hover:opacity-60 rounded-full'>
                        <Image src={user?.user_metadata?.userAvatar||userAvatar} width={40} height={40} alt='user_avatar' className='h-[40px] w-[40px] object-cover rounded-full'/>
                        <p className='text-[#e7e9ea] font-semibold hidden lg:block'>{user?.user_metadata?.username||'please wait..'}</p>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className={`bg-black text-[#e7e9ea] shadow1 cursor-pointer`} onClick={handleLogout}>
                            <p className='flex items-center'><DoorOpen/> {!isPending?`Logout ${user?.user_metadata?.username||'Please wait..'}`:'Signing-out..'}</p>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </nav>
        </header>
    )
}

export default NavMenu