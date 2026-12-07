'use client'
import { Comment, Replies} from '@/lib/types'
import { Camera, Loader, UploadCloudIcon, X } from 'lucide-react'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import avatar from '@/assets/user_avatar.png'
import { ChangeEvent, Dispatch, SetStateAction, useRef, useState, useTransition } from 'react'
import { userState } from '@/contexts/user'
import { handleInput } from '@/lib/helpers'
import { Carousel, CarouselContent } from './carousel'
import PostImages from '../protected_pages/post/PostImages'
import usePostMediaUpload from '@/customs/usePostMediaUpload'
import { createPostEngagement, createPostEngagement_Reply } from '@/app/actions'
import useRepliesStore from '@/contexts/reply_store'
 interface Media {
    url: string;
    type: string;
  }
const ReplyBox = ({comment,setModal}:{comment:Comment,setModal:Dispatch<SetStateAction<boolean>>}) => {
    const [replyText,setReplyText]= useState('')
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const [media, setMedia] = useState<Media[]>([]);
    const [mediaFile, setMediaFile] = useState<FileList | null>(null);
    const [isPending, startTransition] = useTransition();
    const [postPending, startPostTransition] = useTransition()
    usePostMediaUpload(mediaFile, startTransition, setMedia,'comments','media');

  

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files;
    if (file) {
      setMediaFile(file);
    }
  };
    
    const {user} = userState()
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        
    
        startPostTransition(async () => {
          try {
            await createPostEngagement_Reply(replyText, media, user?.id, comment?.id as string, 'reply_media', 'replies','reply_id','comment_id',comment?.user_id as string)
            setReplyText('')
            setMedia([])
            setModal(false)
            // Refetch replies
            const { fetchReplies } = useRepliesStore.getState();
            fetchReplies(comment?.id as string, 0); // Fetch the first page
          } catch (error) {
            console.error('Error creating comment:', error)
            // Here you could add logic to remove the optimistic comment if the API call fails
          }
        })
      }
     
    return (
        <form className='bg-black z-30 max-h-screen lg:max-h-[500px] overflow-y-auto w-[min(100%,600px)] p-3 rounded-xl flex flex-col gap-y-4 space-y-6' onSubmit={handleSubmit}>
            <div>
                <button type="button" onClick={()=>setModal(false)}>
                    <X size={20} color="#e7e9ea" />
                </button>
                <div className='relative'>
                    <div className='flex items-start gap-4'>
                        <div className='relative h-[40px] w-[40px]'>
                            <Image src={comment?.user_profiles?.useravatar||avatar} fill alt={`poster_avatar`} className='h-full w-full object-cover rounded-full' />
                        </div>
                        <div className='flex-1 space-y-1'>
                            <p className='text-[#e7e9ea] text-[14px] font-semibold'>{comment?.user_profiles?.username}</p>
                            {comment.content?.length && <p className='text-[#e7e9ea] text-[14px] font-semibold'>{comment?.content && comment?.content?.length > 20 ? `${comment?.content?.trim().slice(0,20)}...` : comment?.content}</p>}
                            {
                                comment?.comment_media?.length && <p>
                                    <Camera size={18} color='#e7e9ea'/>
                                </p>
                            }
                        </div>
                    </div>
                    {/* Add a vertical line */}
                    <div className="absolute left-5 top-[40px] w-[2px] h-[calc(100%-50px)] bg-[#2f3336]"></div>
                    <div className="flex-1 flex gap-x-3 py-3 mt-4">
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
                            value={replyText}
                            onInput={()=>handleInput(textareaRef)}
                            className="w-full bg-black text-white border-none outline-none resize-none overflow-auto"
                            placeholder="What's happening?"
                            rows={1}
                            style={{ maxHeight: '200px' }}
                            onChange={(e) => setReplyText(e.target.value)}
                        />
                    </div>
                </div>
                {isPending && <Loader size={25} color="#116466" className="animate-spin" />}
                {media.length > 0 && (
                    <Carousel className="flex-1 w-full h-full">
                        <CarouselContent className="w-full h-full flex gap-3">
                            {media.map((med, i: number) => (
                                <PostImages key={i} med={med as any} setMedia={setMedia as any} media={media as any} bucket='comments' folder='media' />
                            ))}
                        </CarouselContent>
                    </Carousel>
                )}
            </div>
            <div className="flex flex-[0.2] items-center justify-between">
                <label
                    htmlFor="post_media"
                    className={`${media.length > 0 && 'opacity-35 pointer-events-none'} flex items-center cursor-pointer gap-x-1`}
                >
                    <UploadCloudIcon size={20} color="#116466" />
                    <span className="text-[#e7e9ea] text-[14px] font-semibold">Upload media</span>
                </label>
                <input
                    type="file"
                    id="post_media"
                    className="hidden"
                    multiple
                    accept="image/*,video/*"
                    onChange={handleChange}
                />
                <button
                    type="submit"
                    className={`${postPending&&'opacity-55'} py-1 px-5 w-fit h-fit bg-[#116466] text-[#e7e9ea] text-[14px] flex justify-end items-center text-center font-bold rounded-full`}
                      disabled={postPending}
                >
                    Reply
                </button>
            </div>
        </form>
    )
}

export default ReplyBox

