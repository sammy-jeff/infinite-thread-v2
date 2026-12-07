'use client'
import ModalOverlay from '@/components/ui/ModalOverlay'
import { Infinity, X } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import logo from '@/assets/Infinite_threads_logo_grey.png'
import { ContextType, ReactNode, useContext } from 'react'
import { CreateAccountContext, CreateAccountContextType } from '@/contexts/CreateAccountContext'
interface props{
  children:ReactNode,
  signup_1:ReactNode,
  signup_2:ReactNode,
  successpage:ReactNode
}
const SignUpLayout = ({children,signup_1,signup_2,successpage}:props) => {
    const router = useRouter()
    const {currentstep,setCurrentstep} = useContext(CreateAccountContext) as any
    
  return (
    <ModalOverlay>
        <div className='h-screen lg:h-[550px] w-[min(100%,600px)] bg-black rounded-2xl flex flex-col'>
        <div className='flex-[0.15] h-full flex items-center px-2 '>
            <button onClick={()=>{
                // setCurrentstep(2)
                router.push('/')
            }}><X size={20} color='#e7e9ea'/></button>
            <div className='flex flex-1 justify-center'>
              {/* <Image className='w-[80px] h-auto object-contain' src={logo} alt='company-logo'/></div> */}
              <Infinity className='lg:w-[80px] w-[60px] h-auto text-[#e7e9ea]'/>
              </div>
        </div>
        <div className='flex-1 h-full max-h-full overflow-y-auto'>
            {currentstep===1&&signup_1}
            {currentstep===2&&signup_2}
            {currentstep===3&&successpage}
        </div>
        </div>
    </ModalOverlay>
  )
}

export default SignUpLayout