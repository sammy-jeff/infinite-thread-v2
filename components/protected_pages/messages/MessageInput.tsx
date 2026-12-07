'use client'
import { deletePostPicture, sendMessageConversation } from '@/app/actions'
import usePostMediaUpload from '@/customs/usePostMediaUpload'
import { handleInput } from '@/lib/helpers'
import { Image as ImageIcon, Loader, LoaderCircle, SendHorizonal, X } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React, { ChangeEvent, FormEvent, useRef, useState, useTransition } from 'react'
interface Media {
    url: string;
    type: string;
  }
const MessageInput = ({friend_id,user_id}:{friend_id:string,user_id:string}) => {
    const [text, setText] = useState('')
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const [media, setMedia] = useState<Media[]>([]);
    const [mediaFile, setMediaFile] = useState<FileList | null>(null);
    const [isPending, startTransition] = useTransition();
    const [messagePending, startmessageTransition] = useTransition()
    const [deletePending,startDeleteTransition] = useTransition()
    const router = useRouter()
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files;
    if (file) {
      setMediaFile(file);
    }
  };
  usePostMediaUpload(mediaFile,startTransition,setMedia,'messages','media')
  const handleDelete = () => {
    startDeleteTransition(() => {
      deletePostPicture(media[0].url,'messages','media')
        .then(() => {
          console.log('deleted successfully!!');
          const filteredMedia = media.filter((medFil) => medFil.url !== media[0].url);
          setMedia(filteredMedia);
        })
        .catch((err) => console.log(err));
    });
  };
  // handle message submission client-side
  const handleSubmit = async (e:FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    startmessageTransition(()=>{
      sendMessageConversation(friend_id,user_id,text,media[0])
      .then((res)=>{
        console.log(res);
        
        if (res) {
          const newQuery = { cnv_id: res }; // Key-value pair to add
          const searchParams = new URLSearchParams(window.location.search);
          // Append the new query parameter
          Object.entries(newQuery).forEach(([key, value]) => searchParams.set(key, value));
          // Update the URL
           const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
          router?.push(newUrl)
          router?.refresh()
        }
        console.log('message sent')
        setText('')
        setMedia([])
      }
      )
      .catch(err=>console.log(err)
      )
    })
  }
    return (
        <form className='h-fit w-[95%] px-1 rounded-lg bg-[#202327]' onSubmit={handleSubmit}>
            {isPending&&<Loader size={25} color='#116466' className='animate-spin' />}
            {media?.length>0&&<div className='relative w-[321px] h-[150px]'>
                    {media[0].type.startsWith('image')&&<Image src={media[0].url} fill className='w-full h-full object-cover rounded-lg opacity-35' alt='mesage_media'/>}
                    {media[0].type.startsWith('video')&&<video src={media[0].url} autoPlay={false} controls className='w-full h-full object-cover'/>}
                    <button
                        className="absolute z-[10] top-0 h-[30px] w-[30px] rounded-full flex justify-center items-center bg-black opacity-55"
                        onClick={handleDelete}
                        disabled={deletePending}
                    >
                        {deletePending?<LoaderCircle color='#116466' size={18} className='animate-spin
                        
                        '/>:<X size={18} color="#e7e9ea" />}
                    </button>
                </div>}
           <div className='flex items-center gap-x-2'>
           <div>
                <input type="file" accept='image/*,video/*' id='message_media' multiple={false} className='hidden' onChange={handleChange}/>
                <label htmlFor='message_media' className='cursor-pointer'><ImageIcon size={20} color='#116466'/></label>
            </div>
            <div className="flex-1 flex items-center">
                <textarea 
                    ref={textareaRef} 
                    className='w-full py-[10px] text-[14px] bg-inherit resize-none outline-none text-[#71767b] overflow-hidden'
                    placeholder='Start new message'
                    onInput={() => handleInput(textareaRef)}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={1}
                />
            </div>
            <button type="submit" disabled={messagePending}>{messagePending?<LoaderCircle color='#116466' size={18} className='animate-spin
                        
                        '/>:<SendHorizonal size={20} color='#116466'/>}</button>
           </div>
        </form>
    )
}

export default MessageInput

