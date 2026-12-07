import Image from 'next/image'
import React, { ReactNode } from 'react'
import msgBanner from '@/assets/infinite xmas.webp'
import MessagesWrapper from '@/components/protected_pages/messages/MessagesWrapper';
import Conversations from '@/components/protected_pages/messages/Conversations';
import { createClient } from '@/utils/supabase/server';
const MessageLayout =async ({children}:{children:ReactNode}) => {
  const supabase = await createClient()
  const {data,error} = await supabase?.auth.getUser()
  if (error) {
    throw error
  }
  
  return (
    <div className='relative min-h-screen lg:flex lg:w-[95%]'>
      <div className='text-white max-h-screen overflow-y-auto w-full lg:flex-[0.5] lg:border-r lg:border-r-[#2F3336] p-4 space-y-3' >
        <h1 className='text-[clamp(18px,3vw,20px)] font-bold'>Messages</h1>
        <Image src={msgBanner} alt='msg_banner' className='rounded-md h-[100px] object-cover opacity-80'/>
        <Conversations user_id = {data?.user?.id}/>
      </div>
      <MessagesWrapper>
        {children}
      </MessagesWrapper>
    </div>
  )
}

export default MessageLayout