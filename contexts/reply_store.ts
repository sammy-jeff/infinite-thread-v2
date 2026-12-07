'use client';
import { create } from 'zustand';
import { createClient } from '@/utils/supabase/client';
import { Replies } from '@/lib/types';

const PAGE_SIZE = 4; // Define your page size
const supabase = createClient(); // Replace with your Supabase client initialization

type RepliesStore = {
  replies: Record<string, Replies[]>; // Group replies by comment_id
  hasMore: Record<string, boolean>; // Track pagination for each comment
  isLoading: Record<string, boolean>; // Loading state per comment
  fetchReplies: (commentId: string, page: number) => Promise<void>;
  resetReplies: (commentId: string) => void;
};

const useRepliesStore = create<RepliesStore>((set, get) => ({
  replies: {},
  hasMore: {},
  isLoading: {},

  fetchReplies: async (commentId, page) => {
    // Set loading state for the specific comment
    set((state) => ({
      isLoading: { ...state.isLoading, [commentId]: true },
    }));

    try {
      const { data, error } = await supabase
        .from('replies')
        .select(
          `*,
          reply_author:user_profiles!fk_reply_user(username, useravatar),
          parent_author:user_profiles!fk_replying_to_user(username),
          reply_media (id, url, media_type)`
        )
        .eq('comment_id', commentId)
        .order('created_at', { ascending: false })
        .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1);

      if (error) {
        console.error('Supabase error:', error);
        return;
      }

      const currentReplies = get().replies[commentId] || [];
      const hasMore = data.length === PAGE_SIZE;

      // Update replies and pagination for the specific comment
      set((state) => ({
        replies: {
          ...state.replies,
          [commentId]: page === 0 ? data : [...currentReplies, ...data],
        },
        hasMore: { ...state.hasMore, [commentId]: hasMore },
      }));
    } catch (error) {
      console.error('Error fetching replies:', error);
    } finally {
      // Reset loading state for the specific comment
      set((state) => ({
        isLoading: { ...state.isLoading, [commentId]: false },
      }));
    }
  },

  resetReplies: (commentId) => {
    // Reset state for a specific comment
    set((state) => ({
      replies: { ...state.replies, [commentId]: [] },
      hasMore: { ...state.hasMore, [commentId]: false },
      isLoading: { ...state.isLoading, [commentId]: false },
    }));
  },
}));

export default useRepliesStore;
