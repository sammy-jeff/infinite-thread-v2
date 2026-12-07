import React, { useEffect, useState, useTransition } from 'react'
import { NotificationsProps } from './NotificationsWrapper'
import { userState } from '@/contexts/user';
import { Post } from '@/lib/types';
import avatar from '@/assets/user_avatar.png'
import { createClient } from '@/utils/supabase/client';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { formatDate } from '@/lib/helpers';
import { markAsRead } from '@/app/actions';

const Notification = ({notification}:{notification:NotificationsProps}) => {
    const {user} = userState()
    const supabase = createClient()
    const [transition,startTransition] = useTransition()
    const [reference,setReference] = useState<any>(null)
    const linkMsg = `/messages/${notification?.reference_id}$${user?.id}?cnv_id=${notification?.conversation_id}`
    const profileLink = `/${notification?.reference_id}/${reference?.username}?profile=true&poster_id=${notification?.reference_id}`
    const router = useRouter()
    const [post,setPost] = useState<Post|null>(null)
    const linkPost = `/${post?.user_profiles?.username}/status?p_id=${post?.id}`
    const handleRead = ()=>{
        startTransition(()=>{
            markAsRead(notification).then((res)=>console.log(res)
            )
            .catch((error)=>console.log(error)
            )
        })
    }
    const fetchPost = async()=>{
        if (!notification?.main_post_id) return 
        try {
            const {data,error} = await supabase.from('posts')
            .select(`id,content,user_profiles(username)`)
            .eq('id',notification?.main_post_id)
            .single()
            if (error) {
                throw new Error(error?.message)
            }
            setPost(data as any)
        } catch (error) {
            console.log(error);
        }
    }
    const fetchUser = async()=>{
        try {
            const {data,error} = await supabase.from('user_profiles')
            .select(`username,useravatar,id`)
            .eq('id',notification?.reference_id)
            .single()
            if (error) {
                throw new Error(error?.message)
            }
            setReference(data as any)
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(()=>{
        Promise.all([fetchUser(),fetchPost()])
    },[])

    console.log(reference, notification?.notification_type);
    
  return (
    <>
        {notification?.notification_type==='new_reaction'&&<div className={`${!notification?.is_read?'opacity-30':''} p-4 border-b border-b-[#2F3336] w-full cursor-pointer flex gap-3`} onClick={()=>{
            handleRead()
            router.push(linkPost)
        }}>
        <Heart size={25} fill='red'/>
        <div>
        <div className='relative h-[40px] w-[40px]'>
                <Image src={reference?.useravatar||avatar} fill alt='user_pic' className='w-full h-full object-cover rounded-full'/>
            </div>
        <p className='text-[15px]'>{reference?.username} liked your contribution <span className='text-[12px] text-[#71767b] font-semibold'>{formatDate(notification?.created_at)}</span></p>
        </div>
    </div>}
    {notification?.notification_type==='new_comment'&&<div className={`${!notification?.is_read?'opacity-30':''} p-4 border-b border-b-[#2F3336] w-full cursor-pointer flex gap-3`} onClick={()=>{
            handleRead()
            router.push(linkPost)
        }}>
        {/* <Heart size={25} fill='red'/> */}
        <div className='relative h-[40px] w-[40px]'>
                <Image src={reference?.useravatar||avatar} fill alt='user_pic' className='w-full h-full object-cover rounded-full'/>
            </div>
        <div>
        <p className='text-[15px]'>{reference?.username} commented on your post <span className='text-[12px] text-[#71767b] font-semibold'>{formatDate(notification?.created_at)}</span></p>
        <p className='text-[13px] text-[#71767b] font-semibold'>{post?.content}</p>
        </div>
    </div>}
    {notification?.notification_type==='new_reply'&&<div className={`${!notification?.is_read?'opacity-30':''} p-4 border-b border-b-[#2F3336] w-full cursor-pointer flex gap-3`} onClick={()=>{
            handleRead()
            router.push(linkPost)
        }}>
        {/* <Heart size={25} fill='red'/> */}
        <div className='relative h-[40px] w-[40px]'>
                <Image src={reference?.useravatar||avatar} fill alt='user_pic' className='w-full h-full object-cover rounded-full'/>
            </div>
        <div>
        
        <p className='text-[15px]'>{reference?.username} replied to your comment on a post you are following <span className='text-[12px] text-[#71767b] font-semibold'>{formatDate(notification?.created_at)}</span></p>
        <p className='text-[13px] text-[#71767b] font-semibold'>{post?.content}</p>
        </div>
    </div>}
    {notification?.notification_type==='new_message'&&<div className={`${!notification?.is_read?'opacity-30':''} p-4 border-b border-b-[#2F3336] w-full cursor-pointer flex gap-3`} onClick={()=>{
            handleRead()
            router.push(linkMsg)
        }}>
        {/* <Heart size={25} fill='red'/> */}
        <div className='relative h-[40px] w-[40px]'>
                <Image src={reference?.useravatar||avatar} fill alt='user_pic' className='w-full h-full object-cover rounded-full'/>
            </div>
        <div>
        <span className='text-[12px] text-[#71767b] font-semibold'>{formatDate(notification?.created_at)}</span>
        <p className='text-[15px]'>{reference?.username} sent you a message</p>
        {/* <p>{post?.content}</p> */}
        </div>
    </div>}
    {notification?.notification_type==='new_follower'&&<div className={`${!notification?.is_read?'opacity-30':''} p-4 border-b border-b-[#2F3336] w-full cursor-pointer flex gap-3`} onClick={()=>{
            handleRead()
            router.push(profileLink)
        }}>
        {/* <Heart size={25} fill='red'/> */}
        <div className='relative h-[40px] w-[40px]'>
                <Image src={reference?.useravatar||avatar} fill alt='user_pic' className='w-full h-full object-cover rounded-full'/>
            </div>
        <div>
        <span className='text-[12px] text-[#71767b] font-semibold'>{formatDate(notification?.created_at)}</span>
        <p className='text-[15px]'>{reference?.username} is now following you</p>
        {/* <p>{post?.content}</p> */}
        </div>
    </div>}
    </>
  )
}

export default Notification