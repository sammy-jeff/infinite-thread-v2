'use client'
import { createClient } from '@/utils/supabase/client';
import { User } from '@supabase/supabase-js';
import React, { Dispatch, TransitionStartFunction, useEffect } from 'react'

const useUploadUserProfilePic = (bucket:string,folder:string,file:File|null|any,local:string,setLocal:Dispatch<string>,startTransition:TransitionStartFunction,user:User,result:string) => {
    const supabase = createClient()
    
    useEffect(() => {
        const uploadAvatar = async () => {
          try {
            // Upload the new avatar
            const { data, error } = await supabase.storage
              .from(bucket)
              .upload(`${folder}/${file?.name}${user.id}`, file, {
                upsert: true,
              });
      
            if (error) {
              console.error('Upload error:', error.message);
              return;
            }
  
            console.log('Upload success');
            const { data: urlData } = await supabase.storage
              .from(bucket)
              .getPublicUrl(`${folder}/${file.name}${user.id}`);
            
            setLocal(urlData.publicUrl);
  
            // Delete the previous avatar if it exists
            if (result) {
              const oldAvatarPath = result.split('/').pop();
              const { error: deleteError } = await supabase.storage
                .from(bucket)
                .remove([`${folder}/${oldAvatarPath}`]);
              
              if (deleteError) {
                console.error('Error deleting old avatar:', deleteError.message);
              } else {
                console.log('Old avatar deleted successfully');
              }
            }
          } catch (error: any) {
            console.error('Error during avatar update:', error?.message);
          }
        };
      
        if (file) {
          startTransition(()=>uploadAvatar())
        }
      }, [file]);
}

export default useUploadUserProfilePic