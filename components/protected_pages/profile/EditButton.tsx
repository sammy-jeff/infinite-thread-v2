'use client'
import { userState } from '@/contexts/user'
import Link from 'next/link'
import { usePathname } from 'next/navigation'


const EditButton = ({id}:{id:string}) => {
    const pathname = usePathname()
    const {user} = userState((state)=>state)
  return (
    <Link href={`${pathname}?updateprofile=true`} className={`${user?.id!==id&&'hidden'} text-[#e7e9ea] text-[clamp(14px,2vw,16px)] font-semibold border-white border-[1px] w-fit h-fit px-4 py-1 rounded-full`}>Edit profile</Link>
  )
}

export default EditButton