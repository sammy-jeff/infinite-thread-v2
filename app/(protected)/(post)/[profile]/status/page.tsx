import PostMain from '@/components/protected_pages/home/Post'
import CommentWrapper from '@/components/protected_pages/mainPost/CommentWrapper'
import EngageBox from '@/components/ui/EngageBox'
import Header from '@/components/ui/Header'
import { getPost } from '@/lib/APIs/getPost'
import { createClient } from '@/utils/supabase/server'
import React from 'react'

const PostExpanded =async ({params,searchParams}:{params:{profile:string},searchParams:{[key:string]:string|string[]|undefined}}) => {
    const {profile} =await params
    const {p_id}= await searchParams
    const supabase =await createClient()
    const { data, error } = await supabase
            .from('posts')
            .select(`*, user_profiles (username, useravatar), media (id, url, media_type)`)
            .eq('id', p_id)
            .single();
    if (error) {
      throw new Error(error.message); 
    }
  return (
    <main className='py-3'>
        <Header/>
        <PostMain key={data?.id} post={data}/>
        <CommentWrapper parent_post_id={p_id as string}/>
    </main>
  )
}

export default PostExpanded