import { Check } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const SuccessPage = () => {
  return (
    <div className='flex flex-col items-center justify-center h-full space-y-2'>
        <div className='w-fit h-fit rounded-full bg-[#116466] flex items-center justify-center p-1'>
            <Check className='text-[#e7e9ea] h-[100px] w-[100px] animate-pulse'/>
        </div>
        <h2 className='text-[#e7e9ea] text-[clamp(23px,3vw,31px)] font-bold'>Success!!</h2>
        <p className='text-[#e7e9ea] text-[clamp(14px,2vw,16px)] font-semibold text-center max-w-[400px]'>An account verification email was sent to your mail, please proceed to complete registration.</p>
        <Link href={`/`} className='text-[#116466] font-bold text-[14px,2vw,16px]'>back to home</Link>
    </div>
  )
}

export default SuccessPage