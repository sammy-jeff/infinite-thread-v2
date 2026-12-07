'use client'
import { Heart, MessageCircle, MessageSquareText } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const PostCallToAction = ({handleReaction,isPending,id,username,...optimsticState}:{reactionCount:number,handleReaction:()=>void,liked:boolean,isPending:boolean,username:string,id:string}) => {
  
  return (
    <div className={`${isPending&&'opacity-50'} flex items-center justify-around`}>
          <Link href={`/${username}/status?p_id=${id}`} className='text-[#71767b] text-[clamp(12px,2vw,14px)] font-semibold flex items-center gap-x-1'>
            <MessageCircle size={20} color='#71767b' />
            {/* <span>0</span> */}
          </Link>
          <button 
            onClick={handleReaction} 
            className='text-[#71767b] text-[clamp(12px,2vw,14px)] font-semibold flex items-center gap-x-1' 
            disabled={isPending}
          >
            <Heart 
              size={20} 
              color='#71767b' 
              className={`${optimsticState?.liked ? 'fill-red-600' : 'fill-none'}`}
            />
            <span>{optimsticState?.reactionCount}</span>
          </button>
          <Link href={``} className='text-[#71767b] text-[clamp(12px,2vw,14px)] font-semibold flex items-center gap-x-1'>
            <MessageSquareText size={20} color='#71767b' />
          </Link>
        </div>
  )
}

export default PostCallToAction