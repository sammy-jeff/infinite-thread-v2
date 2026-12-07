'use client'
import Image from 'next/image'
import Link from 'next/link'
import React, { useTransition } from 'react'
import userAvatar from '@/assets/user_avatar.png'
import { userState } from '@/contexts/user'
import { followUser } from '@/app/actions'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'
const User = ({user}:{user:any}) => {
    const {user:me} = userState((state)=>state)
    const [isPending,startTransition] = useTransition()
    const router = useRouter()
    const addFollowers= async () => {
       startTransition(()=>{
        followUser(me?.id as string,user?.id)
        .then(res=>{
          console.log(res)
          router.refresh()
        }
        )
        .catch((err)=>{
          console.log(err)
          router.refresh()
        })
       })
     }
  return (
    <li className='flex items-center hover:bg-gray-900 p-2'key={user?.id}>
        <Link href={`/${user?.id}/${user?.username}?profile=true&poster_id=${user?.id}`} className='flex-1 flex items-center gap-x-2 hover:underline'>
            <div className='relative h-[40px] w-[40px]'>
            <Image className='h-full w-full object-cover' src={user?.useravatar||userAvatar} alt='user picture' fill />
            </div>
            <span className='text-[#e7e9ea] font-semibold'>{user?.username}</span>
        </Link>
        <button className='bg-[#eff3f4] text-[#0f1419] px-4 py-1 rounded-full' onClick={addFollowers}>{isPending?<Loader2 size={20} color='#0f1419' className='animate-spin'/>:'Follow'}</button>
    </li>
  )
}

export default User