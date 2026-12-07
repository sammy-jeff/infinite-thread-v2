'use client'
import ModalOverlay from '@/components/ui/ModalOverlay'
import { Infinity, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import logo from '@/assets/Infinite_threads_logo_grey.png'
import Image from 'next/image'
import { ReactNode, useContext } from 'react'
import { OnBoardingContext } from '@/contexts/OnboardingContext'

interface props{
    children:ReactNode,
    login_one:ReactNode,
    login_two:ReactNode
}
const SignInLayout = ({children,login_one,login_two}:props) => {
    const router = useRouter()
    const {currentStep,setCurrentStep} = useContext(OnBoardingContext) as any
    console.log(currentStep);
    
  return (
    <ModalOverlay>
    <div className='h-screen lg:h-[550px] w-[min(100%,600px)] bg-black rounded-2xl flex flex-col'>
        <div className='flex-[0.15] h-full flex items-center px-2 '>
            <button onClick={()=>{
                setCurrentStep(1)
                router.push('/')
            }}><X size={20} color='#e7e9ea'/></button>
            <div className='flex flex-1 justify-center'>
                {/* <Image className='w-[80px] h-auto object-contain' src={logo} alt='company-logo'/> */}
                <Infinity className='lg:w-[80px] w-[60px] h-auto text-[#e7e9ea]'/>
                </div>
        </div>
        <div className='flex-1 h-full max-h-full overflow-y-auto'>
            {currentStep===1&&login_one}
            {currentStep===2&&login_two}
        </div>
    </div>
</ModalOverlay>
  )
}

export default SignInLayout