import { Loader } from 'lucide-react'
import React from 'react'

const MessageMainLoading = () => {
  return (
    <div className='flex items-center justify-center w-full h-full'>
        <Loader size={40} color='#116466' className='animate-spin'/>
    </div>
  )
}

export default MessageMainLoading