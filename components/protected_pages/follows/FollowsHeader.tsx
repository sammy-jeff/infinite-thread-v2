'use client'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useParams, usePathname, useRouter } from 'next/navigation'


const FollowsHeader = () => {
    const {profileId,username} = useParams()
    const pathname = usePathname()
    const router = useRouter()
  return (
    <header className='h-[120px]  bg-black sticky z-10 top-0 border-b flex flex-col   border-b-[#2F3336] p-4'>
        <div className='flex items-center gap-x-4 flex-1'>
            <button onClick={()=>router.back()} className='text-[#e7e9ea] text-[clamp(20px,3vw,25px)] font-bold'><ArrowLeft/></button>
            <h1 className='text-[#e7e9ea] text-[clamp(20px,3vw,25px)] font-bold'>{username}</h1>
        </div>
        <div className='flex justify-between'>
        <Link className='text-[#e7e9ea] text-[15px] font-semibold flex flex-col items-center justify-center w-full' href={`/following/${profileId}/${username}`}>
          <span>Following</span>
          <div className={`${pathname===`/following/${profileId}/${username}`&&'h-[5px] w-[100px] bg-[#116466] absolute bottom-0'}`}/>
        </Link>
        <Link className='text-[#e7e9ea] text-[15px] font-semibold flex flex-col items-center justify-center w-full' href={`/followers/${profileId}/${username}`}>
          <span>Followers</span>
          <div className={`${pathname===`/followers/${profileId}/${username}`&&'h-[5px] w-[100px] bg-[#116466] absolute bottom-0'}`}/>
        </Link>
        </div>
    </header>
  )
}

export default FollowsHeader