'use client'
import avatar from '@/assets/user_avatar.png'
import { useEffect, useState } from "react";
import EmptyConversation from "./EmptyConversation";
import ModalOverlay from "@/components/ui/ModalOverlay";
import SearchUser from "./SearchUser";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import Image from 'next/image';
import { timeAgo } from '@/lib/helpers';
import { usePathname } from 'next/navigation';
import { LoaderIcon } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
const PAGE_SIZE=10
const Conversations = ({user_id}:{user_id:string}) => {
  const supabase = createClient()
  const [conversations,setConversations] = useState<any[]>([])
  const [modal,setModal] = useState(false)
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { inView, ref } = useInView({ threshold: 0 });
  const pathname = usePathname()
  const {signal} = new AbortController()
  const fetchConversations = async (pageToFetch:number) => {
    if (isLoading || !hasMore) return;
    setIsLoading(true)
    try {
      const response = await fetch(
        `/api/conversations?userId=${user_id}&page=${pageToFetch}&pageSize=${PAGE_SIZE}`,
      {signal});
      const {conversations:serverConv} = await response.json();
      console.log(serverConv);
      setConversations((prevConversations:any)=>pageToFetch===0?serverConv:[...prevConversations,...serverConv])
      setPage(pageToFetch + 1);
      if (serverConv?.length < PAGE_SIZE) setHasMore(false);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(()=>{
    fetchConversations(0)
  },[])
  // Infinite scrolling
  useEffect(() => {
   
      if (inView) fetchConversations(page);
    
    
  }, [inView, page]);

  useEffect(() => {
    const channel = supabase
      .channel('realtime_conversations')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'conversations' },
        async () => {
          console.log('Real-time update received. Refetching latest conversations...');
          setPage(0); // Reset pagination
          setHasMore(true); // Ensure infinite scrolling remains functional
          await fetchConversations(0); // Fetch the first page
        }
      )
      .subscribe();
  
    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, fetchConversations]);
  
  
  console.log(conversations);
  
  return (
    <div className="relative flex-1 flex flex-col h-full">
      <div className="flex-1 h-full flex flex-col">
        {conversations?.length > 0 ? (
          conversations.map((conversation) => {
            const fren_id =
              conversation?.user_one_id === user_id
                ? conversation?.user_two_id
                : conversation?.user_one_id;
            const mainUserId =
              user_id !== conversation?.user_two_id
                ? conversation?.user_one_id
                : conversation?.user_two_id;
            const isUserOne = conversation.user_one_id === user_id;
            const useravatar = isUserOne
              ? conversation.user_two?.useravatar
              : conversation.user_one.useravatar;
            const username = isUserOne
              ? conversation.user_two?.username
              : conversation.user_one?.username;
  
            const activeConversation = () => {
              return pathname === `/messages/${fren_id}$${mainUserId}`;
            };
  
            return (
              <Link
                href={`/messages/${fren_id}$${mainUserId}?cnv_id=${conversation?.id}`}
                key={conversation?.id}
                className={`${
                  activeConversation() &&
                  'bg-gray-900 border-r-[#116466] border-r-[3px]'
                } flex gap-x-2 items-center hover:bg-gray-800 transition-colors p-2`}
              >
                <div className="relative w-[45px] h-[45px] rounded-full">
                  <Image
                    src={useravatar || avatar}
                    fill
                    alt="avatar"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div>
                  <div className="space-x-2">
                    <span className="text-[15px] font-semibold">{username}</span>
                    <span className="text-[13px] font-semibold text-[#71767b]">
                      {timeAgo(conversation?.updated_at)}
                    </span>
                  </div>
                  <p className="text-[14px] text-[#71767b]">
                    {conversation?.last_message &&
                    conversation?.last_message.length > 30
                      ? `${conversation?.last_message.trim().slice(0, 30)}...`
                      : conversation?.last_message}
                  </p>
                </div>
              </Link>
            );
          })
        ) : (
          <div className="lg:hidden block h-full">
            <EmptyConversation setModal={setModal} />
          </div>
        )}
        {/* Place the target element here */}
       
      </div>
  
      {/* Modal Overlay */}
      {modal && (
        <ModalOverlay>
          <SearchUser setModal={setModal} />
        </ModalOverlay>
      )}
  
      {/* Loading State */}
      {isLoading && (
        <div className="text-center w-full">
          <LoaderIcon size={20} color="green" className="animate-spin mx-auto" />
        </div>
      )}
       <div ref={ref} className="h-10"></div>
    </div>
  );
  
}

export default Conversations