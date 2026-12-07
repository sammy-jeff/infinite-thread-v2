import { create } from 'zustand'
import { createClient } from '@/utils/supabase/client'

interface NotificationStore {
  unreadCount: number
  setUnreadCount: (count: number) => void
  subscribeToNotifications: (userId: string) => () => void
}

export const useNotificationStore = create<NotificationStore>((set) => ({
  unreadCount: 0,
  setUnreadCount: (count) => set({ unreadCount: count }),
  subscribeToNotifications: (userId) => {
    const supabase = createClient()

    // Fetch initial unread count
    const fetchInitialUnreadCount = async () => {
      const { count, error } = await supabase
        .from('notifications')
        .select('*', { count: 'exact' })
        .eq('user_id', userId)
        .eq('is_read', false)

      if (count !== null && !error) {
        set({ unreadCount: count })
      }
    }

    fetchInitialUnreadCount()

    // Set up real-time subscription
    const channel = supabase.channel('notifications')
      .on(
        'postgres_changes', 
        { 
          event: 'INSERT', 
          schema: 'public', 
          table: 'notifications',
          filter: `user_id=eq.${userId}`
        },
        (payload) => {
          set((state) => ({ unreadCount: state.unreadCount + 1 }))
        }
      )
      .on(
        'postgres_changes', 
        { 
          event: 'UPDATE', 
          schema: 'public', 
          table: 'notifications',
          filter: `user_id=eq.${userId}`
        },
        (payload) => {
          // If a notification is marked as read, decrement the count
          if (payload.new.is_read) {
            set((state) => ({ unreadCount: Math.max(0, state.unreadCount - 1) }))
          }
        }
      )
      .subscribe()

    // Return unsubscribe function
    return () => {
      supabase.removeChannel(channel)
    }
  }
}))