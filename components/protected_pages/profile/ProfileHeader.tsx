'use client'

import { User } from "@supabase/supabase-js"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

const ProfileHeader = ({user}:{user:any}) => {
    const router = useRouter();
  return (
    <header className='bg-transparent sticky z-10 backdrop-blur-md top-0 text-[#e7e9ea] flex items-center gap-x-3 w-full h-[50px] px-3'>
         <button onClick={()=>router.back()} className="p-2 rounded-full hover:bg-gray-400 hover:opacity-65">
            <ArrowLeft color="#e7e9ea"/>
         </button>
          <span className="text-[clamp(18px,3vw,20px)] font-bold">{user?.username}</span>
      </header>
  )
}

export default ProfileHeader