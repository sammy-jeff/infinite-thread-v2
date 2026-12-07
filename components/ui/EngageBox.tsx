'use client'

import { useState, useRef, useTransition } from 'react'
import Image from 'next/image'
import { userState } from '@/contexts/user'
import { Carousel, CarouselContent } from './carousel'
import { handleInput } from '@/lib/helpers'
import { Loader, UploadCloudIcon } from 'lucide-react'
import usePostMediaUpload from '@/customs/usePostMediaUpload'
import PostImages from '../protected_pages/post/PostImages'
import { createPostEngagement } from '@/app/actions'
import avatar from '@/assets/user_avatar.png'
import { Comment } from '@/lib/types'

interface Media {
  url: string
  type: string
}

interface EngageBoxProps {
  parent_post_id: string
}

export default function EngageBox({ parent_post_id}: EngageBoxProps) {
  const { user } = userState((state) => state)
  const [postContent, setPostContent] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [media, setMedia] = useState<Media[]>([])
  const [mediaFile, setMediaFile] = useState<FileList | null>(null)
  const [isPending, startTransition] = useTransition()
  const [postPending, startPostTransition] = useTransition()

  usePostMediaUpload(mediaFile, startTransition, setMedia, 'comments', 'media')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files
    if (file) {
      setMediaFile(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    

    startPostTransition(async () => {
      try {
        await createPostEngagement(postContent, media, user?.id, parent_post_id, 'comment_media', 'comments','comment_id','post_id')
        setPostContent('')
        setMedia([])
      } catch (error) {
        console.error('Error creating comment:', error)
        // Here you could add logic to remove the optimistic comment if the API call fails
      }
    })
  }

  return (
    <form
      className="bg-black max-h-screen overflow-y-auto w-full p-3 flex flex-col gap-y-4 border-b border-b-[#2f3336]"
      onSubmit={handleSubmit}
    >
      <div className="flex gap-x-3 py-3">
        <div className="relative h-[45px] w-[45px] rounded-full">
          <Image
            src={user?.user_metadata?.userAvatar || avatar}
            alt="user picture"
            fill
            className="h-full w-full object-cover rounded-full"
          />
        </div>
        <textarea
          ref={textareaRef}
          value={postContent}
          onInput={() => handleInput(textareaRef)}
          className="w-full bg-black text-white text-[14px] border-none outline-none resize-none overflow-auto"
          placeholder="Post your comment"
          rows={1}
          style={{ maxHeight: '200px' }}
          onChange={(e) => setPostContent(e.target.value)}
        />
      </div>
      {isPending && <Loader size={25} color="#116466" className="animate-spin" />}
      {media.length > 0 && (
        <Carousel className="flex-1 w-full h-full">
          <CarouselContent className="w-full h-full flex gap-3">
            {media.map((med, i) => (
              <PostImages key={i} med={med} setMedia={setMedia} media={media} bucket="comments" folder="media" />
            ))}
          </CarouselContent>
        </Carousel>
      )}
      <div className="flex flex-[0.2] items-center justify-between">
        <label htmlFor="comment_media" className="flex items-center cursor-pointer gap-x-1">
          <UploadCloudIcon size={20} color="#116466" />
          <span className="text-[#e7e9ea] text-[12px] font-semibold">Upload media</span>
        </label>
        <input
          type="file"
          id="comment_media"
          className="hidden"
          multiple
          accept="image/*,video/*"
          onChange={handleChange}
        />
        <button
          type="submit"
          className={`${
            postPending ? 'opacity-50' : ''
          } py-1 px-4 text-[14px] w-fit h-fit bg-[#116466] text-[#e7e9ea] flex justify-end items-center text-center font-bold rounded-full`}
          disabled={postPending}
        >
          Reply
        </button>
      </div>
    </form>
  )
}