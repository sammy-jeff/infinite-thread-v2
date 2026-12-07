import PostWrapper from '@/components/protected_pages/home/PostWrapper'
import { createClient } from '@/utils/supabase/server'
import React from 'react'

const SubscribedPage =async ({searchParams}:{searchParams:{[key:string]:string|string[]|undefined}}) => {
  const supabase =await createClient()
  const {subscribed} = await searchParams
  const {data,error} =await supabase.auth.getUser()
  if (error) {
    return <h1 className='text-white p-5 text-[20px]'>Sorry, something went wrong!!</h1>
  }
  if (subscribed!=='true') {
    return <h1 className='text-white p-5 text-[20px]'>Invalid URL!! Please use the system recognized URL</h1>
  }
  return (
    <>
      <PostWrapper subscribed = {subscribed} userId={data?.user?.id}/>
    </>
  )
}

export default SubscribedPage