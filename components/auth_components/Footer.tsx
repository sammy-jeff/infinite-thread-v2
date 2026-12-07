import { Infinity } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
    const date = new Date().getFullYear()
  return (
    <footer className='bg-gray-200 py-5 flex items-center justify-center'>
        <div className='w-[80%] flex gap-x-3 items-center justify-center'>
            <div className='flex gap-x-1 items-center'>
                <Infinity size={25} color='#0a66c2'/>
                <span className='text-[clamp(14px,2vw,16px)] text-[#00000099]'>©{date}</span>
            </div>
            <ul className='text-[clamp(12px,2vw,14px)] text-[#00000099] flex flex-wrap gap-x-2 lg:gap-y-0 gap-y-3 justify-center lg:flex-nowrap'>
                <li><Link href={`#`}>Accessibility</Link></li>
                <li><Link href={`#`}>Privacy Policy</Link></li>
                <li><Link href={`#`}>Copyright Policy</Link></li>
                <li><Link href={`#`}>Guest Controls</Link></li>
                <li><Link href={`#`}>Language</Link></li>
                <li><Link href={`#`}>About</Link></li>
                <li><Link href={`#`}>User Agreement</Link></li>
                <li><Link href={`#`}>Cookie Policy</Link></li>
                <li><Link href={`#`}>Brand Policy</Link></li>
                {/* <li><Link href={`#`}>Community Guidelines</Link></li> */}
            </ul>
        </div>
    </footer>
  )
}

export default Footer