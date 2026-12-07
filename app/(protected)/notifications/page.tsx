import NotificationsWrapper from '@/components/protected_pages/notifications/NotificationsWrapper'
import React from 'react'

const NotificationsPage = () => {
  return (
    <main className='text-white min-h-screen flex flex-col'>
        <header className='h-[70px] p-4 bg-black/50 backdrop-blur-md backdrop-saturate-150 sticky z-10 top-0 border-b text-[#fff]  border-b-[#2F3336] shadow-lg'>
            <h1 className='font-bold text-[clamp(18px,2vw,20px)]'>Notifications</h1>
        </header>
        <div className='flex-1 h-full overflow-auto flex flex-col'>
            <NotificationsWrapper/>
        </div>
    </main>
  )
}

export default NotificationsPage