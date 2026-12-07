'use client';

import { Replies } from '@/lib/types';
import React, { useEffect, useState } from 'react';
import RepliesMain from './RepliesMain';
import { LoaderIcon } from 'lucide-react';
import useRepliesStore from '@/contexts/reply_store';

const RepliesWrapper = ({ parent_post_id }: { parent_post_id: string }) => {
  const { replies, fetchReplies, hasMore, isLoading, resetReplies } = useRepliesStore();
  const [page, setPage] = useState(0);

  useEffect(() => {
    // Fetch replies for the current parent_post_id on mount or when parent_post_id changes
    fetchReplies(parent_post_id, 0);
    setPage(0);

    // Reset replies for the current parent_post_id on unmount or parent_post_id change
    return () => resetReplies(parent_post_id);
  }, [parent_post_id, fetchReplies, resetReplies]);

  const handlePagination = async () => {
    if (isLoading[parent_post_id] || !hasMore[parent_post_id]) return;

    const nextPage = page + 1;
    setPage(nextPage);
    await fetchReplies(parent_post_id, nextPage);
  };

  const currentReplies = replies[parent_post_id] || [];
  const isLoadingReplies = isLoading[parent_post_id] || false;

  return (
    <div className="relative pl-12">
      {/* Thread line */}
      {currentReplies.length > 0 && (
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#2f3336] dark:bg-gray-700" />
      )}

      

      {currentReplies.map((reply: Replies, index: number) => (
        <div key={reply.id || index} className="relative mb-4">
          {/* Horizontal connector */}
          {reply && (
            <div className="absolute left-[-24px] top-8 w-6 h-0.5 bg-[#2f3336] dark:bg-gray-700" />
          )}
          <RepliesMain reply={reply} />
        </div>
      ))}

      {isLoadingReplies && (
        <div className="text-center w-full">
          <LoaderIcon size={20} color="green" className="animate-spin mx-auto" />
        </div>
      )}

      {hasMore[parent_post_id] && !isLoadingReplies && (
        <button
          onClick={handlePagination}
          className="w-full text-center text-blue-500 text-[14px] font-semibold"
        >
          Load more
        </button>
      )}
    </div>
  );
};

export default RepliesWrapper;
