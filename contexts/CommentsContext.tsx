// import { create } from "zustand";
// import { Comment } from "@/lib/types";

// const PAGE_SIZE = 4;

// interface CommentsState {
//   comments: Comment[];
//   page: number;
//   hasMore: boolean;
//   isLoading: boolean;
//   totalComments: number | null; // To store the count
//   fetchComments: (parent_post_id: string, reset?: boolean) => Promise<void>;
//   addComment: (newComment: Comment) => void;
//   resetComments: () => void;
// }

// export const useCommentsStore = create<CommentsState>((set, get) => ({
//   comments: [],
//   page: 0,
//   hasMore: true,
//   isLoading: false,
//   totalComments: null, // Initializing total count

//   // Fetch comments with pagination
//   fetchComments: async (parent_post_id, reset = false) => {
//     const { page, isLoading, hasMore } = get();
//     if (isLoading || (!hasMore && !reset)) return;

//     set({ isLoading: true });

//     try {
//       const response = await fetch(
//         `/api/comments?page=${reset ? 0 : page}&pageSize=${PAGE_SIZE}&p_id=${parent_post_id}`
//       );
//       const { data, count } = await response.json();

//       set((state) => ({
//         comments: reset ? data : [...state.comments, ...data],
//         hasMore: data.length >= PAGE_SIZE,
//         page: reset ? 1 : state.page + 1,
//         totalComments: count, // Store total comment count
//       }));
//     } catch (error) {
//       console.error("Error fetching comments:", error);
//     } finally {
//       set({ isLoading: false });
//     }
//   },

//   // Add a new comment to the list
//   addComment: (newComment) => {
//     set((state) => ({
//       comments: [newComment, ...state.comments],
//       totalComments: (state.totalComments ?? 0) + 1, // Increment count
//     }));
//   },

//   // Reset comments
//   resetComments: () => {
//     set({
//       comments: [],
//       page: 0,
//       hasMore: true,
//       totalComments: null,
//     });
//   },
// }));
