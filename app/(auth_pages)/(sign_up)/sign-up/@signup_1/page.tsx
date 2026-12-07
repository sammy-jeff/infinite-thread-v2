'use client'
import Image from 'next/image'
import googleSvg from '@/assets/google.svg'
import { ChangeEvent, useContext, useTransition } from 'react'
import { CreateAccountContext } from '@/contexts/CreateAccountContext'
import FloatingLabelInput from '@/components/auth_components/FloatingInput'
import Link from 'next/link'
import Head from 'next/head'


const SignUp_1 = () => {
  const context = useContext(CreateAccountContext)
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // Your logic here
    const {value,name} = event.target
    context?.setSignUpData((prev)=>({...prev,[name]:value}))
}
const handleNext = ()=>{
  context?.setCurrentstep(2)
 }

 
  return (
    <>
      <Head>
        <title>Sign up</title>
      </Head>
      <div className='flex justify-center h-full w-full'>
      <div className='w-[90%] flex flex-col items-center space-y-8'>
      <h1 className='text-[#e7e9ea] text-[clamp(23px,3vw,31px)] font-bold text-start'>Create your account</h1>
         <div className='space-y-5'>
         {/* <button type='button' className={`${isPending&&'opacity-25'} auth_button text-[#0f1419] bg-white py-[8px] flex items-center justify-center gap-x-3 w-[300px] font-semibold`}>
                  Continue with Google
                  <Image src={googleSvg} alt='google_icon' className='w-[18px] h-auto object-contain'/>
                </button> */}
                <div className='flex items-center w-[300px] gap-x-2'>
                 <div className='h-[1px] flex-1 bg-[#71767b]'/>
                  <p className='text-[#e7e9ea]'>or</p>
                  <div className='h-[1px] flex-1 bg-[#71767b]'/>
                </div>
                <FloatingLabelInput type='email' val={context?.signUpData?.email} name='email'
                    label='Email Address' className='' id='email' htmlFor='email'  onChange={handleChange}/>
                <FloatingLabelInput type='password' id='password' htmlFor='password' val={context?.signUpData?.password} name='password'
                    label='Password' className='' onChange={handleChange}/>
                <button  className={`auth_button text-[#0f1419] font-bold ${!context?.signUpData?.email.length||!context?.signUpData.password?'bg-gray-400 opacity-20':''} bg-white py-[8px] flex items-center justify-center gap-x-3 w-full `} disabled={!context?.signUpData?.email||!context?.signUpData.password?true:false} onClick={handleNext} >
                  Next
                </button>
         </div>
         <p className='text-[15px] text-[#71767b]'>Already have an account? <Link href={`/sign-in`} className='text-[#116466] font-semibold'>Sign in</Link></p>
      </div>
    </div>
    </>
  )
}

export default SignUp_1