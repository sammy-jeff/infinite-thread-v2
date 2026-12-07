'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const HomeHeader = () => {
  const pathname = usePathname()
  console.log(pathname);
  
  return (
    <header className='h-[60px] bg-black/50 backdrop-blur-md backdrop-saturate-150 sticky z-10 top-0 border-b text-[#71767b] justify-between flex border-b-[#2F3336] shadow-lg'>
      <Link href={`/home`} className='relative flex flex-col w-full items-center justify-center'>
        <span className={`${pathname === '/home' && 'text-[#e7e9ea] font-bold'} w-fit h-full relative flex flex-col justify-center`}>
          For you
          <div className={`${pathname !== '/home' && 'hidden'} w-full h-[5px] absolute bottom-0 bg-[#116466]`} />
        </span>
      </Link>

      <Link href={`/subscribed?subscribed=${'true'}`} className='flex flex-col w-full items-center justify-center'>
        <span className={`${pathname === '/subscribed' && 'text-[#e7e9ea] font-bold'} w-fit h-full relative flex flex-col justify-center`}>
          Subscribed
          <div className={`${pathname !== '/subscribed' && 'hidden'} w-full h-[5px] absolute bottom-0 bg-[#116466]`} />
        </span>
      </Link>
    </header>
  )
}

export default HomeHeader
