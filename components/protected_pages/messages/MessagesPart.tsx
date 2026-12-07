'use client'

import { formatDate } from "@/lib/helpers";
import { createClient } from "@/utils/supabase/client";
import { LoaderIcon } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
const PAGE_SIZE = 4
const MessagesPart = ({user_id}:{user_id:string}) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [conversationId, setConversationId] = useState(searchParams.get('cnv_id') || '');
  const supabase = createClient()
  const [messages,setMessages] = useState<any[]>([])
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { inView, ref } = useInView({ threshold: 0 });
  const {signal} = new AbortController()
  console.log(conversationId);
  const fetchMessages = async (pageToFetch:number) => {
    if (!conversationId) return
    if (isLoading || !hasMore) return;
    setIsLoading(true)
    try {
      const response = await fetch(
        `/api/messages?cnv_id=${conversationId}&page=${pageToFetch}&pageSize=${PAGE_SIZE}`,
      {signal});
      const {data} = await response.json();
      setMessages((prevMessages:any)=>pageToFetch===0?data:[...prevMessages,...data])
      setPage(pageToFetch + 1);
      if (data?.length < PAGE_SIZE) setHasMore(false);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(()=>{
    fetchMessages(0)
  },[conversationId])
   // Infinite scrolling
   useEffect(() => {
    let isMounted = true
    if (isMounted) {
      if (inView) fetchMessages(page);
    }
    return ()=>{
      isMounted=false
    }
  }, [inView, page]);
  console.log(messages);

   // Real-time Supabase updates
   useEffect(() => {
    // if (!conversationId) return
    const channel = supabase
      .channel('realtime_messages')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'messages' },
        async (payload) => {
          const newMsg = payload.new as any;
          console.log(newMsg);
          
          const { data: fullMsg } = await supabase
            .from('messages')
            .select(
              `*, message_media (id, url, media_type)`
            )
            .eq('conversation_id', newMsg?.conversation_id)
            .eq('id', newMsg?.id)
            .single();
          console.log(fullMsg);
          
          setMessages((prev) => [fullMsg, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, conversationId]);

  
  return (
    <div className='flex-[0.7] h-full p-4 space-y-4 overflow-y-auto flex flex-col-reverse'>
      
      {messages.length>0&&messages?.map((message:any)=>{
        // const isUser = message?.sender_id===user_id
        // console.log(isUser);
        
        return <div key={message?.id} className={`${message?.sender_id===user_id&&'items-end'} flex-col w-full flex items-start`}>
          {message?.message_media.length>0&&<div className='relative w-[321px] h-[150px]'>
                    {message?.message_media[0].media_type.startsWith('image')&&<Image src={message?.message_media[0].url} fill className='w-full h-full object-cover rounded-lg' alt='mesage_media'/>}
                    {message?.message_media[0].media_type.startsWith('video')&&<video src={message?.message_media[0].url} autoPlay={false} controls className='w-full h-full object-cover'/>}
                </div>}
                <div className={`${message?.sender_id === user_id ? 'bg-green-800' : ''} w-fit text-[14px] p-2 bg-[#2f3336] rounded-lg`}>
                  {message?.content}
              </div>

          <div className="text-[12px] text-[#71767b]">{formatDate(message?.created_at)}</div>
        </div>
      })}
      {isLoading && (
        <div className="text-center w-full">
          <LoaderIcon size={20} color="green" className="animate-spin mx-auto" />
        </div>
      )}
      <div ref={ref} style={{ height: '10px' }}></div>
    </div>
  )
}

export default MessagesPart