import FollowsHeader from '@/components/protected_pages/follows/FollowsHeader'
import React, { ReactNode } from 'react'

const FollowingsLayout = ({children}:{children:ReactNode}) => {
  return (
    <div className='flex flex-col min-h-screen'>
        <FollowsHeader/>
        {children}
    </div>
  )
}

export default FollowingsLayout