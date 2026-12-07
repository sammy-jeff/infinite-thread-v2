import { Loader } from 'lucide-react'
import React from 'react'

const ProfileLoading = () => {
  return (
    <div className='h-full flex justify-center items-center'>
        <Loader size={30} color='#116466' className='animate-spin' />
    </div>
  )
}

export default ProfileLoading