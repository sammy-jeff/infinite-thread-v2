'use client'

import { timeAgo } from '@/lib/helpers'
import { Post } from '@/lib/types'
import { EllipsisIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useEffect, useOptimistic, useState, useTransition } from 'react'
import { userState } from '@/contexts/user'
import { likePost, unLikePost } from '@/app/actions'
import PostCallToAction from '../PostCallToAction'
import avatar from '@/assets/user_avatar.png'

const PostMain = ({ post }: { post: Post }) => {
  const [reactionCount, setReactionCount] = useState(0)
  const [liked, setLiked] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const { user } = userState((state) => state)
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const [optimisticState, setOptimisticState] = useOptimistic(
    { liked, reactionCount },
    (state, newState: { liked: boolean; reactionCount: number }) => newState
  )

  const getReactionCount = async () => {
    setIsLoading(true)
    try {
      const req = await fetch(`/api/getReactions/${post?.id}?field=post_id`)
      const res = await req.json()
      if (res.error) {
        throw new Error(res.error)
      }
      const userReaction = res?.data?.find((reaction:any) => reaction.user_id === user?.id)??false
      setReactionCount(res.count)
      setLiked(userReaction!==false)
    } catch (error) {
      console.error('Error fetching reaction count:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleReaction = () => {
    if (!user?.id) {
      return
    }

    startTransition(async () => {
      const newLikedState = !optimisticState.liked
      const newReactionCount = newLikedState
        ? optimisticState.reactionCount + 1 
        : Math.max(0, optimisticState.reactionCount - 1)

      setOptimisticState({ liked: newLikedState, reactionCount: newReactionCount })

      try {
        if (newLikedState) {
          await likePost(user.id, 'post_id', post.id)
        } else {
          await unLikePost('post_id', user.id, post.id)
        }
        setLiked(newLikedState)
        setReactionCount(newReactionCount)
      } catch (error) {
        console.error('Error updating reaction:', error)
        setOptimisticState({ liked, reactionCount })
      }
    })
  }

  useEffect(() => {
    getReactionCount()
  }, [post.id, user?.id])

  const handlePostClick = () => {
    router.push(`/${post?.user_profiles?.username}/status?p_id=${post?.id}`)
  }

  return (
    <div
      className='min-h-[178px] w-full border-b-[#2F3336] border-b flex items-start p-3 gap-x-4 mt-4 cursor-pointer'
      onClick={handlePostClick}
    >
      <div className='relative h-[50px] w-[50px]' onClick={(e) => e.stopPropagation()}>
        <Link href={`/${post?.user_id}/${post?.user_profiles?.username}?profile=true&poster_id=${post?.user_id}`}>
          <Image src={post.user_profiles.useravatar||avatar} fill alt={`poster_avatar`} className='h-full w-full object-cover rounded-full' />
        </Link>
      </div>
      <div className='flex-1 flex flex-col min-h-[178px] gap-y-2'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-x-2' onClick={(e) => e.stopPropagation()}>
            <Link href={`/${post?.user_id}/${post?.user_profiles?.username}?profile=true&poster_id=${post?.user_id}`} className='text-[#e7e9ea] hover:underline font-semibold'>
              {post?.user_profiles?.username}
            </Link>
            <span className='text-[#71767b]'>{timeAgo(post?.created_at)}</span>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation()
              console.log('Ellipsis button clicked')
            }}
            className="p-2 rounded-full hover:bg-gray-200 hover:bg-opacity-10 transition-colors"
          >
            <EllipsisIcon size={25} className="text-[#e7e9ea]" />
          </button>
        </div>
        <div className='w-full h-full flex-1 flex flex-col gap-y-1'>
          <p className='text-[#e7e9ea] text-[clamp(14px,2vw,16px)]'>{post?.content}</p>
          <div
            className={`grid gap-2 ${
              post.media.length === 1
                ? 'grid-cols-1'
                : post.media.length === 3
                ? 'grid-cols-2 grid-rows-2'
                : 'grid-cols-2'
            }`}
          >
            {post.media.map((med, i) => (
              <div key={med?.id}>
                {med?.media_type?.startsWith('image') && med?.url && (
                  <div
                    className={`relative w-full ${
                      post.media.length === 3 && i === 2 ? 'col-span-2' : 'h-[150px]'
                    }`}
                  >
                    <Image
                      src={med.url}
                      fill
                      alt="post_image"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      placeholder='blur'
                      blurDataURL={med.url}
                    />
                  </div>
                )}
                {med?.media_type?.startsWith('video') && med?.url && (
                  <video
                    src={med.url}
                    controls
                    className={`w-full object-cover ${
                      post.media.length === 3 && i === 2 ? 'col-span-2' : 'h-[250px]'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
        {isLoading ? (
          <div className="flex justify-center items-center h-10">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-500"></div>
          </div>
        ) : (
          <div onClick={(e) => e.stopPropagation()}>
            <PostCallToAction 
              handleReaction={handleReaction} 
              isPending={isPending} 
              id={post?.id} 
              username={post?.user_profiles?.username} 
              {...optimisticState}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default PostMain