import Footer from '@/components/auth_components/Footer'
import React, { ReactNode } from 'react'
import logo from '@/assets/Infinite_threads_logo_grey.png'
import Image from 'next/image'
import googleSvg from '@/assets/google.svg'
import Link from 'next/link'
import OnBoardingProvider from '@/contexts/OnboardingContext'
import { Infinity } from 'lucide-react'

const AuthLayout =async ({children}:{children:ReactNode}) => {
  
  return (
    <OnBoardingProvider>
          <div className='relative min-h-screen flex justify-center items-center bg-[#000]'>
      <div className='h-full w-[90%] lg:w-[80%] flex flex-col lg:flex-row lg:justify-between lg:items-center'>
        <div>
            {/* <Image src={logo} alt='logo_grey' className='w-[150px] lg:w-[540px] h-auto object-contain'/> */}
            <Infinity className='text-[#e7e9ea]  w-[120px] h-auto lg:w-[200px]'/>
        </div>
        <div className='flex flex-col space-y-6'>
          <h1 className='text-[#e7e9ea] text-[clamp(40px,5vw,64px)] font-bold' role='heading' aria-level={1}>Happening now</h1>
          <div className='space-y-5'>
              <h2 className='text-[#e7e9ea] text-[clamp(23px,3vw,31px)] font-bold'>Join today</h2>
              <div className='space-y-2'>
                {/* <AuthButton text='Sign-up with Google' text_color='#0f1419' className='bg-white'/> */}
                <button type='button' className={`auth_button text-[#0f1419] bg-white py-[8px] flex items-center justify-center gap-x-3 w-[300px] font-semibold`}>
                  Sign-up with Google
                  <Image src={googleSvg} alt='google_icon' className='w-[18px] h-auto object-contain'/>
                </button>
                <div className='flex items-center w-[300px] gap-x-2'>
                 <div className='h-[1px] flex-1 bg-[#71767b]'/>
                  <p className='text-[#e7e9ea]'>or</p>
                  <div className='h-[1px] flex-1 bg-[#71767b]'/>
                </div>
                <div className='w-[300px] space-y-1'>
                <Link href={`/sign-up`} className={`auth_button text-[#fff] font-bold bg-[#116466] py-[8px] flex items-center justify-center gap-x-3 w-full `}>
                  Create account
                </Link>
                <p className='max-w-full text-[#71767b] text-[11px]'>
                  By signing up, up you agree to the <Link href={`#`} className='text-[#116466] font-bold'>Terms of Service</Link> and <Link href={`#`} className='text-[#116466] font-bold'>Privacy Policy</Link>, including <Link href={`#`} className='text-[#116466] font-bold'>Cookie Use</Link>
                </p>
                </div>
              </div>
          </div>
          <div className='space-y-2'>
            <h2 className='text-[17px] text-[#e7e9ea] font-bold'>Already have an account?</h2>
            <Link href={`/sign-in`} className={`auth_button text-[#116466] border-[1px] border-[#536571]  py-[8px] flex items-center justify-center gap-x-3 w-[300px] font-semibold`}>
                  Sign in
                </Link>
          </div>
        </div>
      </div>
        {children}
    </div>
    </OnBoardingProvider>
  )
}

export default AuthLayout