"use client"
import { signUp } from '@/app/actions'
import FloatingLabelInput from '@/components/auth_components/FloatingInput'
import { CreateAccountContext } from '@/contexts/CreateAccountContext'
import Link from 'next/link'
import React, { ChangeEvent, FormEvent, useContext, useState } from 'react'

const SignUp_2 = () => {
  const context = useContext(CreateAccountContext)
  const handleChange =(e:ChangeEvent<HTMLInputElement>)=>{
    const {name,value} = e.target
    context?.setSignUpData((prev)=>({...prev,[name]:value}))
  }
  const [error,setError] = useState('')
  const [loading,setLoading] = useState(false)
  const handleSubmit = async (event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault()
    setLoading(true)
    await signUp(context?.signUpData as any)
    .then((res)=>{
      if (res.error) {
        setError(res.error)
      }
      else if (res.success) {
        setError('')
        context?.setCurrentstep(3)
      }
    })
    .catch((err)=>{
      console.log(err);
    })
    .finally(()=>{
      setLoading(false)
    })
  }
  return (
    <div className='flex justify-center h-full w-full'>
        <div className='w-[90%] flex flex-col items-center'>
          <form className='flex-1 h-full flex flex-col' onSubmit={handleSubmit}>
          <h1 className='text-[#e7e9ea] text-[clamp(23px,3vw,31px)] font-bold text-start'>Enter your password</h1>
          {error&&<p className='text-destructive font-semibold text-[clamp(12x,2vw,14px)]'>{error}</p>}
          <div className='flex-1'>
          <FloatingLabelInput val={context?.signUpData?.email} name='email' type='email'
                    label='Email Address' className='opacity-20'  value={context?.signUpData.email} disabled/>
            <FloatingLabelInput type='password' name='password' val={context?.signUpData.password} label='Password' className='opacity-20' value={context?.signUpData.password} disabled/>
            <FloatingLabelInput type='text' name='username' val={context?.signUpData.username} label='username' className='' onChange={handleChange} />
          </div>
          <button  className={`auth_button text-[#0f1419] font-bold bg-[#fff] ${!context?.signUpData?.username||loading&&'bg-gray-400 opacity-15'} bg-white py-[8px] flex items-center justify-center gap-x-3 w-full `} disabled={!context?.signUpData?.username||loading as any}>
                  {loading?'Processing...':'Sign up'}
                </button>
          </form>
          <p className='flex-[0.2] text-[#71767b] mt-3'>Already have an account? <Link href={`/sign-in`} className='text-[#116466] font-bold'>Sign up</Link></p>
        </div>
    </div>
  )
}

export default SignUp_2