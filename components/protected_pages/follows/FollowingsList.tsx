// app/users/[username]/[id]/following/page.tsx
'use client'
import { createClient } from '@/utils/supabase/client';
import { useEffect, useState } from 'react';
import User_Following from './User_Following';
import { useInView } from 'react-intersection-observer';
import { Loader } from 'lucide-react';

const PAGE_SIZE =6; // Define how many records to fetch per page
export default function FollowingPage({id}:{id:string}) {
  const [followingUsers, setFollowingUsers] = useState<any[]>([]);
  const [page, setPage] = useState(0); // Track the current page or offset
  const [hasMore, setHasMore] = useState(true); // Whether more data is available
  const [isLoading, setIsLoading] = useState(false); // Loading state
  const supabase = createClient();
  const { ref, inView } = useInView({
    threshold: 0.1, // Trigger when 10% of the element is visible
    rootMargin: '0px', // Trigger loading slightly before reaching the bottom
    root:null
  });

  // Fetch paginated following users
  const fetchFollowingUsers = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('followers')
      .select(`
        followed_id,
        user_profiles:followed_id (username, useravatar, bio)
      `)
      .eq('follower_id', id)
      .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1);

    setIsLoading(false);

    if (error) {
      console.error('Error fetching following users:', error);
    } else {
      if (data.length < PAGE_SIZE) {
        setHasMore(false); // No more data to fetch
      }
      setFollowingUsers((prev) => {
        const existingUserIds = new Set(prev.map((user) => user?.followed_id));
        const newUsers = data.filter((user) => !existingUserIds.has(user.followed_id));
        return [...prev, ...newUsers];
      });
    }
  };

  useEffect(() => {
    if (id && hasMore) {
      fetchFollowingUsers();
    }
  }, [id, page]); // Run when `id` or `page` changes

  // When the "load more" element comes into view, increment the page number to load more users
  useEffect(() => {
    if (inView && page > 0 && !isLoading && hasMore) {
      setPage((prevPage) => prevPage + 1);
    }
  }, [inView, isLoading, hasMore]);

  // Prevent fetching on first render
  useEffect(() => {
    if (page === 0 && !isLoading && id) {
      setPage(1);
    }
  }, [id]);
 console.log(page);
 console.log(followingUsers);
 console.log(hasMore);
 
 
 
  return (
    <div className="flex flex-col h-full flex-1">
            {followingUsers?.length > 0 ? (
        <ul className="space-y-4 mt-4 flex-1">
          {followingUsers.map((user: any) => (
            <User_Following key={user?.followed_id} user={user} id={id} />
          ))}
        </ul>
      ) : (
        <h2 className="text-[#e7e9ea] text-center font-bold text-[18px] mt-5">
          Nothing to see here!!
        </h2>
      )}
      
      {/* Loading state */}
      {isLoading && <div className='w-full'>
      <Loader className='text-[#116466] text-center animate-spin mx-auto' size={20}/>
      </div>}
      
      {/* "Load More" trigger */}
      {hasMore && (
        <div ref={ref} className="load-more-trigger text-[#e7e9ea]">
          {/* This will act as the trigger for IntersectionObserver */}
          trigger
        </div>
      )}
    </div>
  );
}
