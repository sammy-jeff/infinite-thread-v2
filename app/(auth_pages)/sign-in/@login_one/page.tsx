'use client'
import Image from 'next/image'
import React, { ChangeEvent, useContext, useState } from 'react'
import googleSvg from '@/assets/google.svg'
import Link from 'next/link'
import { OnBoardingContext } from '@/contexts/OnboardingContext'
import FloatingLabelInput from '@/components/auth_components/FloatingInput'
const Login1 = () => {
  const context = useContext(OnBoardingContext)
  const [error,setError] = useState('')
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // Your logic here
    const {value,name} = event.target
    context?.setLoginData((prev)=>({...prev,[name]:value}))
}
 const handleNext = ()=>{
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(context?.loginData.email as string)) {
    setError('Invalid Email Address')
  }
  else{
    setError('')
  context?.setCurrentStep(2)
  }
 }

  return (
    <div className='flex justify-center h-full w-full'>
      <div className='w-[90%] flex flex-col items-center space-y-8'>
      <h1 className='text-[#e7e9ea] text-[clamp(23px,3vw,31px)] font-bold text-start'>Sign in to I-T</h1>
         <div className='space-y-8'>
         <button type='button' className={`auth_button text-[#0f1419] bg-white py-[8px] flex items-center justify-center gap-x-3 w-[300px] font-semibold`}>
                  Sign-up with Google
                  <Image src={googleSvg} alt='google_icon' className='w-[18px] h-auto object-contain'/>
                </button>
                <div className='flex items-center w-[300px] gap-x-2'>
                 <div className='h-[1px] flex-1 bg-[#71767b]'/>
                  <p className='text-[#e7e9ea]'>or</p>
                  <div className='h-[1px] flex-1 bg-[#71767b]'/>
                </div>
                <FloatingLabelInput type='email' val={context?.loginData?.email} name='email'
                    label='Email Address' className='' onChange={handleChange}>
                      {error&&<p className='text-[clamp(12px,2vw,14px)] text-destructive font-semibold'>{error}</p>}
                    </FloatingLabelInput>
                <button  className={`auth_button mt-4 text-[#0f1419] font-bold ${!context?.loginData?.email&&'bg-gray-400'} bg-white py-[8px] flex items-center justify-center gap-x-3 w-full `} disabled={!context?.loginData?.email?true:false} onClick={handleNext}>
                  Next
                </button>
                <Link href={`#`} className={`auth_button text-[#eff3f4] font-bold bg-transparent py-[8px] flex items-center justify-center gap-x-3 w-full border-[#536571] border-[1px] `}>
                  Forgot password?
                </Link>
         </div>
         <p className='text-[15px] text-[#71767b]'>Don&apos;t have an account? <Link href={`/sign-up`} className='text-[#116466] font-semibold'>Sign up</Link></p>
      </div>
    </div>
  )
}

export default Login1