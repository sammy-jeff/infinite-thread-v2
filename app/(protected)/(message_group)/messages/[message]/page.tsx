import { createClient } from '@/utils/supabase/server'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import avatar from '@/assets/user_avatar.png'
import MessageInput from '@/components/protected_pages/messages/MessageInput'
import { ArrowLeft } from 'lucide-react'
import MessagesPart from '@/components/protected_pages/messages/MessagesPart'
import { redirect } from 'next/navigation'
const MessageMain = async ({ params }: { params: { message: string } }) => {
  const { message } =await params
  const friendId = message?.split('%24')[0]
  const user_id = message?.split('%24')[1]
  const supabase = await createClient()
  const {data:mainUser} = await supabase.auth.getUser()
  const fren_id = friendId===mainUser?.user?.id?user_id:friendId;
  const mainUserId = mainUser?.user?.id!==user_id?friendId:user_id
  const user_ids = [fren_id,mainUserId]
  if (!user_ids?.includes(mainUser?.user?.id as string)) {
    redirect('/messages')
  }
  const { data, error } = await supabase
    .from('user_profiles')
    .select(`
      username,useravatar,created_at,bio
    `)
    .eq('id', fren_id)
    .single()
     // Convert the string to a Date object
     const date = new Date(data?.created_at as any);
     // console.log(follows);
     
     // Format the date to display the month in words and year
     const formattedDate = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
     if (error) {
       throw new Error('Something went wrong! Please try again later')
     }

  return (
    <main className='relative h-screen text-white flex flex-col bg-black'>
      <header className='text-white flex-[0.15] px-4 font-semibold bg-black backdrop-blur-lg backdrop-saturate-150 flex items-center h-full gap-x-3'>
        <Link href={`/messages`}><ArrowLeft color='white' size={20}/></Link>  {data?.username}
      </header>
      <div className='flex-1 h-full overflow-auto flex flex-col'>
        <Link
          href={`/${fren_id}/${data?.username}?profile=true&poster_id=${friendId}`}
          className='flex-[0.3] flex flex-col items-center justify-center h-full border-b border-b-[#2F3336] p-4 hover:bg-gray-900 transition-colors space-y-1 cursor-pointer'
        >
          <div className='relative w-[50px] h-[50px] rounded-full'>
          <Image src={data?.useravatar||avatar} fill alt='avatar' className='w-full h-full object-cover rounded-md'/>
          </div>
          <span className='text-[14px] font-semibold'>{data?.username}</span>
          {data?.bio&&<span className='text-[14px]'>{data?.bio}</span>}
          <span className='text-[12px] font-semibold text-[#71767b]'>Joined {formattedDate}</span>
        </Link>
         <MessagesPart user_id={user_id}/>
      </div>
      <div className='flex-[0.15] h-full border-t border-t-[#2F3336] flex items-center justify-center'>
        <MessageInput friend_id={fren_id} user_id={mainUserId}/>
      </div>
    </main>
  )
}

export default MessageMain

