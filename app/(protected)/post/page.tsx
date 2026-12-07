import PostCreate from '@/components/protected_pages/post/CreatePost'
import ModalOverlay from '@/components/ui/ModalOverlay'
import { createClient } from '@/utils/supabase/server'
import React from 'react'

const CreatePost =async () => {
    const supabase =await createClient()
    const {data,error} = await supabase.auth.getUser()
    if (error) {
      throw new Error('Something went wrong!')
    }
  return (
    <ModalOverlay>
        <PostCreate user={data.user}/>
    </ModalOverlay>
  )
}

export default CreatePost