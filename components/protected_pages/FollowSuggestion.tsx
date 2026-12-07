import { createClient } from '@/utils/supabase/server';
import React from 'react';
import User from './User';

const FollowSuggestion = async ({ id }: { id: string }) => {
  const supabase = await createClient();

  // Step 1: Fetch the IDs of users you are following
  const { data: following, error: followingError } = await supabase
    .from('followers')
    .select('followed_id')
    .eq('follower_id', id);

  if (followingError) {
    console.error('Error fetching following users:', followingError);
    return <div>Error fetching following users</div>;
  }

  const followingIds = following?.map((f) => f.followed_id) || [];

  // Step 2: Fetch suggested users in a single query
  const { data: suggestions, error: suggestionsError } = await supabase
    .from('user_profiles')
    .select('*')
    .neq('id', id) // Exclude the current user
    .not('id', 'in', `(${followingIds.join(',')})`) // Exclude users already followed
    .order('created_at', { ascending: false }) // Sort by newest
    .range(0, 2); // Limit to 3 users for suggestions

  if (suggestionsError) {
    console.error('Error fetching suggested users:', suggestionsError);
    return <div>Error fetching suggested users</div>;
  }

  console.log('this is a server component');
  

  return (
    <div className="h-fit w-[350px] border-[#2F3336] border rounded-xl p-3 space-y-3 flex flex-col">
      <h2 className="text-[20px] text-[#e7e9ea] font-bold">Who to follow</h2>
      {suggestions && suggestions.length > 0 ? (
        <ul className="space-y-3">
          {suggestions.map((user) => (
            <User key={user.id} user={user} /> // Assuming 'user' has the necessary fields
          ))}
        </ul>
      ) : (
        <p className="text-[#e7e9ea] text-center font-bold text-[18px] justify-self-center">
          No suggestions available.
        </p>
      )}
    </div>
  );
};

export default FollowSuggestion;
