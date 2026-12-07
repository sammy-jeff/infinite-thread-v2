'use client'
import { followUser, unfollowUser } from '@/app/actions'
import { userState } from '@/contexts/user'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState, useTransition } from 'react'
import { object } from 'zod'

const FollowButton = ({id,follows}:{id:string,follows:{followed_id:string}|null}) => {
    const {user} = userState((state)=>state)
    const [isPending,startTransition] = useTransition()
    const [isFollowing,setIsFollowing] = useState(false)
    const router = useRouter()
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
          unfollowUser(user?.id as string,id as string)
          .then(()=>{
            setIsFollowing(false)
            router.refresh()
          })
          .catch((err)=>console.log(err)
          )
        }
        else{
          followUser(user?.id as string,id as string)
          .then(()=>{
            setIsFollowing(true)
            router.refresh()
          })
          .catch((err)=>console.log(err)
          )
        }
      })
    }
    console.log(follows);
    
  return (
    <button className={`${id===user?.id&&'hidden'} ${isPending&&'opacity-35'} text-[#e7e9ea] text-[clamp(14px,2vw,16px)] font-semibold border-white border-[1px] w-fit h-fit px-4 py-1 rounded-full`} onClick={handleFollow} disabled={isPending}>{isFollowing?'Following':'Follow'}</button>
  )
}

export default FollowButton