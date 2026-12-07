import React, { ReactNode } from 'react'
import HomeHeader from './HomeHeader'

const HomeGroupLayout = ({children}:{children:ReactNode}) => {
  return (
    <div className='min-h-screen flex flex-col'>
        <HomeHeader/>
        {children}
    </div>
  )
}

export default HomeGroupLayout