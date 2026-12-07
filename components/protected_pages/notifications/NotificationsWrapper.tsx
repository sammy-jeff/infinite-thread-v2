'use client'
import React, { useEffect, useState } from 'react'
import Notification from './Notification';
import { useInView } from 'react-intersection-observer';
import { LoaderIcon } from 'lucide-react';
const PAGE_SIZE = 10
export interface NotificationsProps{
  id:string;
  user_id:string;
  notification_type:string;
  reference_id:string;
  created_at:string;
  updated_at:string;
  is_read:boolean;
  main_post_id?:string;
  user_ids?:string;
  conversation_id?:string
} 
const NotificationsWrapper = () => {
  const {signal} = new AbortController()
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [notifications,setNotifications] = useState<NotificationsProps[]>([])
  const { inView, ref } = useInView({ threshold: 0 });
  const fetchNotifications = async (pageToFetch:number) => {
    
    if (isLoading || !hasMore) return;
    setIsLoading(true)
    try {
      const response = await fetch(
        `/api/notifications?page=${pageToFetch}&pageSize=${PAGE_SIZE}`,
      {signal});
      const {data} = await response.json();
      setNotifications((prevNotifications)=>pageToFetch===0?data:[...prevNotifications,...data])
      setPage(pageToFetch + 1);
      if (data?.length < PAGE_SIZE) setHasMore(false);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(()=>{
    fetchNotifications(0)
  },[])
  useEffect(() => {
    if (inView) fetchNotifications(page);
  }, [inView, page]);
  console.log(notifications);
  
  return (
    <div className='flex-1 flex flex-col'>
      <div className='text-white flex-1 h-full'>
        {notifications?.length>0?notifications?.map((notification)=><Notification key={notification?.id} notification={notification}/>):<h2>You don&apos;t have any notification</h2>}
    </div>
      {isLoading && (
        <div className="text-center w-full">
          <LoaderIcon size={20} color="green" className="animate-spin mx-auto" />
        </div>
      )}
      <div ref={ref} style={{ height: '10px' }} className='relative bottom-0'></div>
    </div>
  )
}

export default NotificationsWrapper