'use client';
import EngageBox from '@/components/ui/EngageBox';
import React, { useEffect, useState } from 'react';
import CommentMain from './CommentMain';
import { Comment } from '@/lib/types';
import { useInView } from 'react-intersection-observer';
import { LoaderIcon } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

const PAGE_SIZE = 4;

const CommentWrapper = ({ parent_post_id }: { parent_post_id: string }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();
  const { inView, ref } = useInView({ threshold: 0 });
  const {signal} = new AbortController()
  // Fetch comments with deduplication
  const fetchComments = async (pageToFetch: number) => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    try {
      const response = await fetch(
        `/api/comments?page=${pageToFetch}&pageSize=${PAGE_SIZE}&p_id=${parent_post_id}`,
        { next: { tags: ['comments'] },signal }
      );
      const { data } = await response.json();

      setComments((prev) => {
        const newComments = pageToFetch === 0 ? data : [...prev, ...data];
        return Array.from(new Set(newComments.map((item:Comment) => item.id))).map((id) =>
          newComments.find((item:Comment) => item.id === id)
        );
      });

      setPage(pageToFetch + 1);
      if (data?.length < PAGE_SIZE) setHasMore(false);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Real-time Supabase updates
  useEffect(() => {
    const channel = supabase
      .channel('realtime_comments')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'comments' },
        async (payload) => {
          const newComment = payload.new as any;
          if (parent_post_id!==newComment?.post_id) return 
          const { data: fullComment } = await supabase
            .from('comments')
            .select(
              `*, user_profiles (username, useravatar), comment_media (id, url, media_type)`
            )
            .eq('post_id', parent_post_id)
            .eq('id', newComment?.id)
            .single();
          setComments((prev) => [fullComment, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, parent_post_id]);

  // Infinite scrolling
  useEffect(() => {
    if (inView) fetchComments(page);
  }, [inView, page]);

  useEffect(() => {
    fetchComments(0); // Reset on parent_post_id change
  }, [parent_post_id]);

  return (
    <div>
      <EngageBox parent_post_id={parent_post_id} />
      {!comments.length ? (
        <h2 className="text-white text-center">No comments yet...</h2>
      ) : (
        comments.map((comment: Comment) => (
          <CommentMain key={comment?.id} comment={comment} />
        ))
      )}
      {isLoading && (
        <div className="text-center w-full">
          <LoaderIcon size={20} color="green" className="animate-spin mx-auto" />
        </div>
      )}
      <div ref={ref} style={{ height: '10px' }}></div>
    </div>
  );
};

export default CommentWrapper;
