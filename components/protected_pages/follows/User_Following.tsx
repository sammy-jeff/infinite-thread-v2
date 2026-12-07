'use client'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState, useTransition } from 'react'
import userAvatar from '@/assets/user_avatar.png'
import { userState } from '@/contexts/user'
import { createClient } from '@/utils/supabase/client'
import { followUser, unfollowUser } from '@/app/actions'
import { useRouter } from 'next/navigation'
const User_Following = ({user,id}:{user:any,id:string}) => {
    const [isFollowing,setIsFollowing] = useState(false)
    const {user:mainUser} = userState((state)=>state)
    const supabase = createClient()
    const [follows,setFollows] = useState(null)
    const router = useRouter()
    const [isPending,startTransition] = useTransition()
    useEffect(()=>{
        const getFollows = async () => {
            const {data,error:followsError} = await supabase.from('followers').select('followed_id').eq('follower_id',mainUser?.id).eq('followed_id',user?.followed_id).single()
            setFollows(data as any)
        }
        getFollows()
    },[user])
    useEffect(()=>{
        if (follows) {
            setIsFollowing(true)
        }
        else{
            setIsFollowing(false)
        }
    },[follows])

    const handleFollow = ()=>{
        startTransition(()=>{
          if (isFollowing) {
            unfollowUser(mainUser?.id as string,user?.followed_id as string)
            .then(()=>{
              setIsFollowing(false)
              router.refresh()
            })
            .catch((err)=>console.log(err)
            )
          }
          else{
            followUser(mainUser?.id as string,user?.followed_id as string)
            .then(()=>{
              setIsFollowing(true)
              router.refresh()
            })
            .catch((err)=>console.log(err)
            )
          }
        })
      }
  return <li className='w-full flex  items-center hover:bg-slate-900 py-4 px-3'>
  <Link href={`/${user?.followed_id}/${user?.user_profiles?.username}?profile=true&poster_id=${user?.followed_id}`} className='flex w-[95%] text-[#e7e9ea] items-center'>
     <div className='flex items-center gap-x-4 w-full'>
     <div className='relative w-[50px] h-[50px]'>
     <Image src={user?.user_profiles.useravatar||userAvatar} className='h-full w-full object-cover rounded-full' fill alt={user?.user_profiles.username} />
     </div>
      <span className='flex-1'>{user?.user_profiles.username}</span>
     </div>
  </Link>
  {mainUser?.id!==user?.followed_id&&<button className={`group bg-[#eff3f4] text-[#0f1419] h-fit py-1 px-4 rounded-full ${isFollowing&&'hover:text-destructive'} ${isPending&&'opacity-35'}`} disabled={isPending} onClick={handleFollow}>
            <span className='group-hover:hidden'>{isFollowing?`Following`:`Follow`}</span>
            {isFollowing&&<span className='hidden group-hover:block'>Unfollow</span>}
        </button>}
</li>
}

export default User_Following