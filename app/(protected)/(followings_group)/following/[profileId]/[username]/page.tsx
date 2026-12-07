import FollowingsList from '@/components/protected_pages/follows/FollowingsList';
import { createClient } from '@/utils/supabase/server';
import React from 'react'
export interface FollowingsProps{
  followed_id:string,
  user_profiles:{
    username:string,
    useravatar:string
  }[]
}
const FollowingPage =async ({params}:{params:{profileId:string,username:string}}) => {
    const {profileId,username} =await params

  return (
      <FollowingsList id={profileId}/> 
  )
}

export default FollowingPage