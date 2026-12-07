'use client'
import { Replies } from '@/lib/types'
import Image from 'next/image'
import Link from 'next/link'
import avatar from '@/assets/user_avatar.png'
import { timeAgo } from '@/lib/helpers'
import { EllipsisIcon, Heart, MessageCircle } from 'lucide-react'
import ReplyBox_Thread from '@/components/ui/ReplyBox_Thread'
import ModalOverlay from '@/components/ui/ModalOverlay'
import { useEffect, useState } from 'react'
import { PostReaction } from './CommentMain'
import { userState } from '@/contexts/user'
import { likePost, unLikePost } from '@/app/actions'

const RepliesMain = ({reply}:{reply:Replies}) => {
    const [openModal,setOpenModal] = useState(false)
    const [reaction,setReaction] = useState<PostReaction>({
        count:0,
        liked:false
      })
      const {user} = userState((state)=>state)

    const fetchReactions =async ()=>{
      try {
        const request = await fetch(`/api/getReactions/${reply?.id}?field=reply_id`) 
        const result = await request.json();
        const userReaction = result?.data?.find((reaction:any)=>reaction?.user_id===user?.id)??false
        setReaction({...reaction,count:result?.count,liked:userReaction!==false})
      } catch (error) {
        throw new Error('Something went wrong!! Please try again.')
      }
    }
    
    useEffect(()=>{
     fetchReactions()
    },[reply?.id,user?.id])
    
     const handleReaction =async ()=>{
      if (!user?.id) return
      try {
        if (!reaction?.liked) {
          setReaction({...reaction,count:reaction?.count+1,liked:true})
          await likePost(user?.id,'reply_id',reply?.id as string)
        }
        else{
          setReaction({...reaction,count:reaction?.count-1,liked:false})
          await unLikePost('reply_id',user?.id,reply?.id as string)
        }
      } catch (error) {
        console.error(error)
      }
     }
  return (
    <>
        <div className='min-h-[150px] w-full mt-4'>
            <div className='flex items-start p-3 gap-x-4'>
                <div className='relative h-[40px] w-[40px]'>
                <Link href={`/${reply?.user_id}/${reply?.reply_author?.username}?profile=true&poster_id=${reply?.user_id}`}>
                <Image src={reply?.reply_author?.useravatar||avatar} fill alt={`poster_avatar`} className='h-full w-full object-cover rounded-full' />
                </Link>
                </div>
                <div className='flex-1 flex flex-col min-h-[150px] gap-y-2'>
                    <div className='flex items-center justify-between'>
                        <div className='space-y-1'>
                            <div className='flex items-center gap-x-2'>
                            <Link href={`/${reply?.user_id}/${reply?.reply_author?.username}?profile=true&poster_id=${reply?.user_id}`} className='text-[#e7e9ea] text-[14px] hover:underline font-semibold'>
                                {reply?.reply_author?.username}
                                </Link>
                                <span className='text-[#71767b] text-[14px]'>{timeAgo(reply?.created_at as string)}</span>
                            </div>
                            <p className='font-semibold text-[12px] text-[#71767b]'>replying to <Link className='font-semibold text-[12px] text-[#116466]' href={`/${reply?.replying_to_id}/${reply?.parent_author?.username}?profile=true&poster_id=${reply?.replying_to_id}`}>{reply?.parent_author?.username}</Link></p>
                        </div>
                        <button className='className="p-2 rounded-full hover:bg-gray-200 hover:bg-opacity-10 transition-colors"'>
                    <EllipsisIcon size={20} className="text-[#e7e9ea]" />
                    </button>
                    </div>
                   <div className='w-full h-full flex-1 flex flex-col gap-y-1'>
                        <p className='text-[#e7e9ea] text-[14px]'>{reply?.content}</p>
                        <div className={`grid gap-2 ${
                        reply?.reply_media?.length === 1
                        ? 'grid-cols-1'
                        : reply?.reply_media?.length === 3
                        ? 'grid-cols-2 grid-rows-2'
                        : 'grid-cols-2'
                    }`}>
                        {reply?.reply_media?.map((med:any, i) => (
                    <div key={med?.id}>
                        {med.media_type.startsWith('image') && (
                        <div
                            className={`relative w-full ${
                            reply?.reply_media?.length === 3 && i === 2 ? 'col-span-2' : 'h-[150px]'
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
                            reply?.reply_media?.length === 3 && i === 2 ? 'col-span-2' : 'h-[250px]'
                            }`}
                        />
                )}
              </div>
            ))}
                        </div>
                    </div> 
                    <div className='flex gap-x-3 items-center'>
                        <button onClick={()=>setOpenModal(true)}>
                        <MessageCircle size={15} color='#71767b'/>
                        </button>
                        <button onClick={handleReaction} className='text-[#71767b] text-[12px] font-semibold flex items-center gap-x-1'>
                            <Heart size={15} color='#71767b' className={reaction?.liked?'fill-red-600':'fill-none'}/>
                            <span>{reaction?.count}</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
        
     {
         openModal&&<ModalOverlay>
         <ReplyBox_Thread reply={reply} setModal={setOpenModal}/>
       </ModalOverlay>
     }
    </>
  )
}

export default RepliesMain