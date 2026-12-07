'use client'

import { Post } from "@/lib/types";
import { useEffect, useState, useCallback, Suspense } from "react"
import { useInView } from "react-intersection-observer";
import PostMain from "./Post";
import { LoaderIcon } from "lucide-react";
import LoadingSkeleton from "@/app/(protected)/(home_group)/home/loading";

const PAGE_SIZE = 4;

export default function Component({ subscribed, userId,profile,poster_id }: { subscribed?: string|string[]|undefined; userId?: string,profile?:string|string[]|undefined;poster_id?:string|string[]|undefined }) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: '100px',
  });

  const fetchPosts = useCallback(async (pageToFetch: number) => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    try {
      const response = await fetch(`/api/posts?page=${pageToFetch}&pageSize=${PAGE_SIZE}&userId=${userId}&subscribed=${subscribed}&profile=${profile}&poster_id=${poster_id}`);
      const { data } = await response.json();
      if (data?.length < PAGE_SIZE) {
        setHasMore(false);
      }
      setPosts(prevPosts => {
        const newPosts = pageToFetch === 0 ? data : [...prevPosts, ...data];
        return newPosts.filter((post:any, index:any, self:any) =>
          index === self.findIndex((p:any) => p.id === post.id)
        );
      });
      setPage(pageToFetch + 1);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setIsLoading(false);
    }
  }, [userId, subscribed]);

  useEffect(() => {
    setPosts([]);
    setPage(0);
    setHasMore(true);
    fetchPosts(0);
  }, [subscribed, userId, fetchPosts]);

  useEffect(() => {
    if (inView && !isLoading && hasMore) {
      fetchPosts(page);
    }
  }, [inView, isLoading, hasMore, page, fetchPosts]);

 
  return (
    <div className="space-y-4">
      {posts.map((post: Post) => (
        <Suspense key={post?.id} fallback={<LoadingSkeleton/>}>
          <PostMain key={post.id} post={post} />
        </Suspense>
      ))}
      {isLoading && (
        <div className="text-center w-full">
          {/* <LoaderIcon size={20} color="green" className="animate-spin mx-auto"/> */}
          <LoadingSkeleton/>
        </div>
      )}
      {!isLoading && posts.length === 0 && (
        <h2 className='text-white p-5 text-[20px]'>Nothing to see here!!</h2>
      )}
      <div ref={ref} style={{ height: '10px' }}></div>
    </div>
  );
}