import FollowersList from '@/components/protected_pages/follows/FollowersList'
import React from 'react'

const FollowersPage =async ({params}:{params:{profileId:string,username:string}}) => {
    const {profileId,username} =await params
  return (
    <FollowersList id={profileId}/>
  )
}

export default FollowersPage