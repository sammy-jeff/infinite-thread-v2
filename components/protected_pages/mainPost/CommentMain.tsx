'use client'
import { Comment } from '@/lib/types'
import Image from 'next/image'
import Link from 'next/link'
import React, { Suspense, useEffect, useState } from 'react'
import avatar from '@/assets/user_avatar.png'
import { EllipsisIcon, Heart, MessageCircle } from 'lucide-react'
import { timeAgo } from '@/lib/helpers'
import { userState } from '@/contexts/user'
import { createClient } from '@/utils/supabase/client'
import { likePost, unLikePost } from '@/app/actions'
import { usePathname, useSearchParams } from 'next/navigation'
import ModalOverlay from '@/components/ui/ModalOverlay'
import ReplyBox from '@/components/ui/ReplyBox'
import RepliesWrapper from './RepliesWrapper'
export interface PostReaction{
  count:number
  liked:boolean
}
const CommentMain = ({comment}:{comment:Comment}) => {
  const [reaction,setReaction] = useState<PostReaction>({
    count:0,
    liked:false
  })
  const [openModal,setOpenModal] = useState(false)
 const {user} = userState((state)=>state)

const fetchReactions =async ()=>{
  try {
    const request = await fetch(`/api/getReactions/${comment?.id}?field=comment_id`) 
    const result = await request.json();
    const userReaction = result?.data?.find((reaction:any)=>reaction?.user_id===user?.id)??false
    setReaction({...reaction,count:result?.count,liked:userReaction!==false})
  } catch (error) {
    throw new Error('Something went wrong!! Please try again.')
  }
}

useEffect(()=>{
 fetchReactions()
},[comment?.id,user?.id])

 const handleReaction =async ()=>{
  if (!user?.id) return
  try {
    if (!reaction?.liked) {
      setReaction({...reaction,count:reaction?.count+1,liked:true})
      await likePost(user?.id,'comment_id',comment?.id as string)
    }
    else{
      setReaction({...reaction,count:reaction?.count-1,liked:false})
      await unLikePost('comment_id',user?.id,comment?.id as string)
    }
  } catch (error) {
    console.error(error)
  }
 }
return (
    <>
      <div className='min-h-[150px] w-full border-b-[#2F3336] border-b  mt-4 cursor-pointer'>
      <div className='flex items-start p-3 gap-x-4'>
      <div className='relative h-[40px] w-[40px]'>
        <Link href={`/${comment?.user_id}/${comment?.user_profiles?.username}?profile=true&poster_id=${comment?.user_id}`}>
          <Image src={comment?.user_profiles?.useravatar||avatar} fill alt={`poster_avatar`} className='h-full w-full object-cover rounded-full' />
        </Link>
      </div>
      <div className='flex-1 flex flex-col min-h-[150px] gap-y-2'>
        <div className='flex items-center justify-between'>
        <div className='flex items-center gap-x-2' onClick={(e) => e.stopPropagation()}>
            <Link href={`/${comment?.user_id}/${comment?.user_profiles?.username}?profile=true&poster_id=${comment?.user_id}`} className='text-[#e7e9ea] text-[14px] hover:underline font-semibold'>
              {comment?.user_profiles?.username}
            </Link>
            <span className='text-[#71767b] text-[14px]'>{timeAgo(comment?.created_at as string)}</span>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation()
              console.log('Ellipsis button clicked')
            }}
            className="p-2 rounded-full hover:bg-gray-200 hover:bg-opacity-10 transition-colors"
          >
            <EllipsisIcon size={20} className="text-[#e7e9ea]" />
          </button>
        </div>
        <div className='w-full h-full flex-1 flex flex-col gap-y-1'>
          <p className='text-[#e7e9ea] text-[14px]'>{comment?.content}</p>
          <div
            className={`grid gap-2 ${
              comment?.comment_media?.length === 1
                ? 'grid-cols-1'
                : comment?.comment_media?.length === 3
                ? 'grid-cols-2 grid-rows-2'
                : 'grid-cols-2'
            }`}
          >
            {comment?.comment_media?.map((med:any, i) => (
              <div key={med?.id}>
                {med.media_type.startsWith('image') && (
                  <div
                    className={`relative w-full ${
                      comment?.comment_media?.length === 3 && i === 2 ? 'col-span-2' : 'h-[150px]'
                    }`}
                  >
                    <Image
                      src={med?.url}
                      fill
                      alt="post_image"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      placeholder='blur'
                      blurDataURL={med?.url}
                    />
                  </div>
                )}
                {med.media_type.startsWith('video') && (
                  <video
                    src={med?.url}
                    controls
                    className={`w-full object-cover ${
                      comment?.comment_media?.length === 3 && i === 2 ? 'col-span-2' : 'h-[250px]'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
        <div className='flex gap-x-3 items-center'>
          <Link href={``} onClick={()=>{
            
            setOpenModal(true)
          }}><MessageCircle size={15} color='#71767b'/></Link>
          <button className='text-[#71767b] text-[12px] font-semibold flex items-center gap-x-1' onClick={handleReaction}><Heart size={15} color='#71767b' className={reaction?.liked?'fill-red-600':'fill-none'}/> <span>{reaction?.count}</span></button>
        </div>
      </div>
      
      </div>
      <Suspense fallback={<h2>Loading...</h2>}>
        <RepliesWrapper parent_post_id = {comment?.id as string}/>
      </Suspense>
    </div>
    
    {
      openModal&&<ModalOverlay>
        <ReplyBox comment = {comment} setModal={setOpenModal}/>
      </ModalOverlay>
    }
    </>
  )
}

export default CommentMain