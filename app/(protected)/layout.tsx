import React, { ReactNode } from 'react'
import NavMenu from '@/components/protected_pages/NavMenu'
import { createClient } from '@/utils/supabase/server'
import FollowSuggestion from '@/components/protected_pages/FollowSuggestion'
import SuggestionsContainer from '@/components/protected_pages/SuggestionsContainer'

const ProtectedLayout =async ({children}:{children:ReactNode,postmodal:ReactNode}) => {
  const supabase =await createClient()
  const {data,error} = await supabase.auth.getUser()
   
  
  if (error) {
    throw new Error(error.message)
  }
  return (
   
      <div className='bg-[#000] min-h-screen flex'>
        <NavMenu user={data?.user}/>
        <div className='h-full flex-1'>
          {children}
        </div>
        
        <SuggestionsContainer>
        <div className={`sticky top-0 bottom-0 max-h-screen hidden flex-[0.5] border-l border-l-[#2F3336] lg:flex flex-col items-center p-4`}>
          <FollowSuggestion id={data?.user?.id}/>
      </div>
        </SuggestionsContainer>
    </div>
    
  )
}

export default ProtectedLayout