
import { createClient } from "@/utils/supabase/server";
import { SupabaseClient, User } from "@supabase/supabase-js";
import { MutableRefObject } from "react";

export async function checkExistingUsername(value:string,supabase:SupabaseClient<any,'public',any>) {
    const {data:existingUser,error:userError} = await supabase.from('user_profiles').select('id').eq('username',value).single()
    return existingUser as {id:any}|null
}


export async function checkExistingUsernameUpdate(value:string,supabase:SupabaseClient<any,'public',any>,user:User|null){
    const {data:existingUser,error:userError} = await supabase.from('user_profiles').select('id').eq('username',value).single()
    if (existingUser?.id===user?.id) {
        return
    }
    return existingUser as {id:any}|null
}

export function timeAgo(timestamp: string): string {
  const now: Date = new Date();
  const past: Date = new Date(timestamp);

  // Difference in seconds
  let diffInMilliseconds: number = now.getTime() - past.getTime();

  // Prevent negative values
  if (diffInMilliseconds < 0) {
      diffInMilliseconds = 0;
  }

  const diffInSeconds: number = Math.floor(diffInMilliseconds / 1000);

  // Define time units
  const minute = 60;
  const hour = 60 * minute;
  const day = 24 * hour;
  const month = 30 * day;
  const year = 12 * month;

  // Handle ranges
  if (diffInSeconds < minute) {
      return `${diffInSeconds}s`;
  } else if (diffInSeconds < hour) {
      const minutesAgo = Math.floor(diffInSeconds / minute);
      return `${minutesAgo}m`;
  } else if (diffInSeconds < day) {
      const hoursAgo = Math.floor(diffInSeconds / hour);
      return `${hoursAgo}h`;
  } else if (diffInSeconds < month) {
      const daysAgo = Math.floor(diffInSeconds / day);
      return `${daysAgo}d`;
  } else if (diffInSeconds < year) {
      const monthsAgo = Math.floor(diffInSeconds / month);
      return `${monthsAgo}mth`;
  } else {
      const yearsAgo = Math.floor(diffInSeconds / year);
      return `${yearsAgo}yr`;
  }
}

  

  export const handleInput = (textareaRef:MutableRefObject<HTMLTextAreaElement|null>) => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        200
      )}px`;
    }
  };

  export function formatDate(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
  
    if (diffInHours < 24) {
      // Within a day: "10:12 AM"
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } else if (diffInHours < 7 * 24) {
      // Within a week: "Wed 7:03 AM"
      return date.toLocaleString('en-US', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
    } else {
      // Beyond a week: "May 16, 2024, 5:45 PM"
      return date.toLocaleString('en-US', { 
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  }
  
  
  
  
  
  