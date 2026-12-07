import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const supabase =await createClient();
  const {searchParams } = new URL(request.url);
  const searchParameter = await searchParams
  const page = parseInt(searchParameter.get('page') || '0');
  const pageSize = parseInt(searchParameter.get('pageSize') || '4');
  const isSubscribed = searchParameter.get('subscribed') === 'true'; // Check if the request is for the subscribed page
  const authenticatedUserId = searchParameter.get('userId'); // Assuming you pass the authenticated user's ID
  const profile = searchParameter.get('profile')==='true'
  const poster_id = searchParameter.get('poster_id')
  let query = supabase
    .from('posts')
    .select(`
      *,
      user_profiles (username, useravatar),
      media (id, url, media_type)
    `)
    .order('created_at', { ascending: false })
    .range(page * pageSize, (page + 1) * pageSize - 1);

  if (isSubscribed) {
    // Fetch the IDs of users that the authenticated user is following
    const { data: followedUsers, error: followError } = await supabase
      .from('followers')
      .select('followed_id')
      .eq('follower_id', authenticatedUserId);

    if (followError) {
      return NextResponse.json({ error: followError.message }, { status: 500 });
    }

    const followedUserIds = followedUsers.map(follower => follower.followed_id);

    // Filter posts to include only those from followed users and exclude the authenticated user
    query = query
      .in('user_id', followedUserIds)
      .neq('user_id', authenticatedUserId);
  }
  
  if (profile&&poster_id) {
    query = query
    .eq('user_id',poster_id)
  }
  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data});
}
