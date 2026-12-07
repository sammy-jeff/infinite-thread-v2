'use client'
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

const Header = () => {
    const router = useRouter();
  return (
    <header className='bg-transparent sticky z-10 top-0 text-[#e7e9ea] flex items-center gap-x-3 w-full backdrop-blur-md h-[50px] px-3'>
         <button onClick={()=>router.back()} className="p-2 rounded-full hover:bg-gray-400 hover:opacity-65">
            <ArrowLeft color="#e7e9ea"/>
         </button>
      </header>
  )
}

export default Header