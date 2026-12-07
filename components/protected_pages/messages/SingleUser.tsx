import { UserObject } from '@/lib/types'
import Image from 'next/image'
import avatar from '@/assets/user_avatar.png'
import { useRouter } from 'next/navigation'
import { userState } from '@/contexts/user'
import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
const SingleUser = ({user,setModal}:{user:UserObject,setModal:Dispatch<SetStateAction<boolean>>}) => {
    const router = useRouter()
    const {user:me} = userState()
    const [conversationId,setConversationId] = useState('')
    const supabase = createClient()
    const scenario_1 = user?.id+me?.id;
    const scenario_2 = me?.id+user?.id;
    const getConversationId = async()=>{
       try {
        const {data,error} =await supabase?.from('conversations')
        .select('id')
        .or(`user_ids.eq.${scenario_1},user_ids.eq.${scenario_2}`)
        .limit(1)
        console.log(data);
        
        console.log(error);
        setConversationId(data?data[0]?.id:conversationId)
       } catch (error) {
         console.log(error);
       }
    }
    useEffect(()=>{
        // if (!user) return
        getConversationId()
    },[scenario_1,scenario_2,user])
    const link:string = conversationId?`/messages/${user?.id}$${me?.id}?cnv_id=${conversationId}`:`/messages/${user?.id}$${me?.id}`
  return <div key={user?.id} className='flex items-center gap-x-3 py-3 hover:opacity-55 cursor-pointer' onClick={()=>{
    router?.push(link)
    setModal(false)
    setConversationId('')
}}>
    <div className='relative w-[50px] h-[50px] rounded-full'>
        <Image src={user?.useravatar||avatar} fill alt='avatar' className='w-full h-full object-cover'/>
    </div>
    <div>
        <p>{user?.username}</p>
        <p className='text-[14px] text-[#71767b]'>{user?.bio&&user?.bio.length>30?`${user?.bio.trim().slice(0,30)}...`:user?.bio}</p>
    </div>
</div>
}

export default SingleUser