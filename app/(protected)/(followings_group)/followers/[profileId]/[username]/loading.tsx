import { Loader } from 'lucide-react'
import React from 'react'

const FollowersLoading = () => {
  return (
    <div className='flex-1 h-full flex justify-center items-center'>
        <Loader size={30} color='#116466' />
    </div>
  )
}

export default FollowersLoading