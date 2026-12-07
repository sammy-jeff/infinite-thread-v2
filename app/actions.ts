"use server"
import { MediaItem } from "@/components/protected_pages/post/PostImages";
import { checkExistingUsername, checkExistingUsernameUpdate } from "@/lib/helpers";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { NotificationsProps } from "@/components/protected_pages/notifications/NotificationsWrapper";

interface valuesType{
    email:string;
    password:string
}
interface signUpProps{
    email:string;
    password:string;
    username:string
}
// login user with email and password
export const login = async (values:valuesType) => {
    try {
        const supabase =await createClient()
        const {error} = await supabase.auth.signInWithPassword({
        email:values.email,
        password:values.password,
    })
    if (error) {
        return {error:error.message}
    }
    else{
        return {success:true}
    }
    } catch (error) {
        console.log(error);
    }
   
}

// Create new user
export const signUp = async (values: signUpProps) => {
    const supabase =await createClient();
    const existingUser = await checkExistingUsername(values?.username,supabase)
    if (existingUser) {
        return {error:'username is already taken'}
    }
    
    const { error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: {
            data: {
                username: values.username,
                isVerified: false,
                userAvatar: ''
            },
            emailRedirectTo: `${process.env.NEXT_PUBLIC_URL}/sign-in`
        }
    });

    // Check for specific error codes
    if (error) {
        // console.log('Sign-up error:', error.); // Log the entire error object

        // Check for unique constraint violation
        if (error.message.includes('unique constraint')) {
            return { error: 'Username is already taken' }; // Custom error message
        }

        // You can also check for specific error codes if available
        if (error.code === '23505') { // PostgreSQL unique violation error code
            return { error: 'Username is already taken' }; // Custom error message
        }

        return { error: error.message }; // Return the original error message
    }

    revalidatePath('/home');
    return { success: true };
}





export const updateUser = async (username: string, bio: string, avatar: string, header: string, website: string) => {
    const supabase =await createClient();
    const { data: userData, error: userError } = await supabase.auth.getUser();
    const existingUser = await checkExistingUsernameUpdate(username,supabase,userData.user)
    console.log(existingUser);
    
    if (existingUser) {
        return {error:'username is already taken'}
    }
    // First, get the current user data
    
    if (userError) {
        return { error: userError.message };
    }

    // Now update the user with the retrieved data
    const { data: updatedUserData, error: updateError } = await supabase.auth.updateUser({
        data: {
            userAvatar: avatar,
            username,
            bio,
            header: header,
            website
        }
    });

    if (updateError) {
        return { error: updateError.message };
    }

    revalidatePath('/home', 'layout');
    return { success: true };
}

export const deletePicture =async (folder:string,result:string,img:string)=>{
    const supabase =await createClient();
    const olAvatarPath = result.split('/').pop()
    const {error}= await supabase.storage.from('avatars').remove([`${folder}/${olAvatarPath}`])
    if (error) {
        console.log(error);
    }
    const {error:updateError} = await supabase.auth.updateUser({
        data:{
            [img]:''
        }
    })
    if (updateError) {
        console.log(error);
        
    }
    return {success:true}
}

export async function followUser(followerId: string, followedId: string) {
    const supabase =await createClient()
    const { data, error } = await supabase
      .from('followers')
      .insert([{ follower_id: followerId, followed_id: followedId }]);
  
    if (error) {
      throw new Error(error.message);
    }
    return data;
  }

  export async function unfollowUser(followerId: string, followedId: string) {
    const supabase =await createClient();
    const { data, error } = await supabase
      .from('followers')
      .delete()
      .eq('follower_id', followerId)
      .eq('followed_id', followedId);
  
    if (error) {
      throw new Error(error.message);
    }
    return data;
}
// create post
export async function createPost(content: string, media: MediaItem[], posterId: string) {
    const supabase =await createClient();
    if (content.length<0&&!media.length) return
    
    // Insert the post and get the response
    const { data: postData, error: postError } = await supabase.from('posts')
        .insert([{ user_id: posterId, content: content }])
        .select(); // Use select to get the inserted data

    if (postError) {
        console.log(postError.message);
        return; // Exit if there's an error
    }

    // Get the ID of the newly created post
    const postId = postData[0].id;

    // Create post only if there is any media available
    if (media.length > 0) {
        const mediaInsertPromises = media.map(mediaUrl => {
            return supabase.from('media').insert([{ post_id: postId, url: mediaUrl.url, media_type:mediaUrl.type }]);
        });

        // Wait for all media insertions to complete
        const mediaInsertResults = await Promise.all(mediaInsertPromises);
        
        // Check for errors in media insertions
        mediaInsertResults.forEach(({ error }) => {
            if (error) {
                console.log(error.message);
            }
        });
    }

    // Revalidate paths
    revalidatePath('/home');
    revalidatePath('/subscribed');
}


export const deletePostPicture = async (media:string,bucket:string,folder:string)=>{
    const supabase =await createClient();
    const mediaName = decodeURIComponent(media?.split('/').pop() as string)
    console.log(mediaName);
    
    const {error}= await supabase.storage.from(bucket).remove([`${folder}/${mediaName}`])
    if (error) {
        console.log(error);
        
    }
}

export const likePost =async (user_id:string,post_id:string,id:string)=>{
    const supabase =await createClient();
    // check if a user had already liked a post
    const {data:userData,error:userError} = await supabase.from('reactions').select('user_id')
    .eq(post_id,id)
    .eq('user_id',user_id)
    .maybeSingle()

    if(userError){
        throw new Error(userError.message)
    }
    if (userData) {
        console.log('user Exists');
        return
    }
    const {data,error} =await supabase.from('reactions').insert([{user_id:user_id,[post_id]:id}]).select()
    if (error) {
        throw new Error(error?.message)
    }
}

export async function unLikePost(post_id:string,user_id:string,id:string) {
    const supabase =await createClient();
    // check if a user had already liked a post
    const {data:userData,error:userError} = await supabase.from('reactions').select('user_id')
    .eq(post_id,id)
    .eq('user_id',user_id)
    .maybeSingle()
    if (userData) {
        const { data, error } = await supabase
      .from('reactions')
      .delete()
      .eq(post_id, id)
      .eq('user_id', user_id);
  
    if (error) {
      throw new Error(error.message);
    }
    
    revalidatePath('/home')
    revalidatePath('/subscribed')
    return data;
    }
    return
}

// create post
export async function createPostEngagement(content: string, media: MediaItem[], posterId: string|undefined,parent_id:string,mediaTable:string,engagementTable:string,post_id:string,parent_field:string) {
    const supabase =await createClient();
    if (content.length<0&&!media.length) return
         // Insert the post and get the response
    const { data: postData, error: postError } = await supabase.from(engagementTable)
    .insert([{ user_id: posterId, content: content,[parent_field]:parent_id }])
    .select(); // Use select to get the inserted data

if (postError) {
    console.log(postError.message);
    return; // Exit if there's an error
}

// Get the ID of the newly created post
const postId = postData[0].id;
console.log(post_id);

// Create post only if there is any media available
if (media.length > 0) {

    const mediaInsertPromises = media.map(mediaUrl => {
        return supabase.from(mediaTable).insert([{ [post_id]: postId, url: mediaUrl.url, media_type:mediaUrl.type }]);
    });

    // Wait for all media insertions to complete
    const mediaInsertResults = await Promise.all(mediaInsertPromises);
    
    // Check for errors in media insertions
    mediaInsertResults.forEach(({ error }) => {
        if (error) {
            console.log(error.message);
        }
    });
}

 
// // Revalidate paths
    revalidateTag('comments', 'max')
    
    // revalidatePath(pathname,'layout')
// revalidatePath('/home');
// revalidatePath('/subscribed');
    
  
}

// creating a reply

export async function createPostEngagement_Reply(content: string, media: MediaItem[], posterId: string|undefined,parent_id:string,mediaTable:string,engagementTable:string,post_id:string,parent_field:string,replying_to_id:string) {
    const supabase =await createClient();
   
 
    if (content.length<0&&!media.length) return
    
    
         // Insert the post and get the response
    const { data: postData, error: postError } = await supabase.from(engagementTable)
    .insert([{ user_id: posterId, content: content,[parent_field]:parent_id,replying_to_id }])
    .select(); // Use select to get the inserted data

if (postError) {
    console.log(postError.message);
    return; // Exit if there's an error
}

// Get the ID of the newly created post
const postId = postData[0].id;
console.log(post_id);

// Create post only if there is any media available
if (media.length > 0) {

    const mediaInsertPromises = media.map(mediaUrl => {
        return supabase.from(mediaTable).insert([{ [post_id]: postId, url: mediaUrl.url, media_type:mediaUrl.type }]);
    });

    // Wait for all media insertions to complete
    const mediaInsertResults = await Promise.all(mediaInsertPromises);
    
    // Check for errors in media insertions
    mediaInsertResults.forEach(({ error }) => {
        if (error) {
            console.log(error.message);
        }
    });
}
}

// create message & conversation
export async function sendMessageConversation(user_one_id: string, user_two_id: string, content: string, media: { url: string, type: string }) {
    const supabase = await createClient();
    const scenario_1 = user_two_id+user_one_id
    const scenario_2 = user_one_id+user_two_id
    // Step 1: Check for existing conversation using filter
    const { data: existingConversations, error: conversationError } = await supabase.from('conversations')
        .select('id')
        .or(`user_ids.eq.${scenario_1},user_ids.eq.${scenario_2}`)
        .limit(1); // Limit to 1 result

    if (conversationError) {
        console.error("Error checking existing conversation:", conversationError);
        throw conversationError;
    }

    const existingConversationId = existingConversations[0]?.id;

    if (!existingConversationId) {
        // Create a new conversation
        const { data: newConversation, error: newConversationError } = await supabase.from('conversations')
            .insert({
                user_one_id,
                user_two_id,
                user_ids:scenario_1,
                last_message:content
            })
            .select();

        if (newConversationError) {
            console.error('Error creating new conversation:', newConversationError);
            throw newConversationError;
        }

        const conversationId = newConversation[0]?.id;

        // Insert the message
        const { data: message, error: messageError } = await supabase.from('messages')
            .insert({
                conversation_id: conversationId,
                sender_id: user_two_id,
                content,
                recipient_id:user_one_id
            })
            .select();

        if (messageError) {
            console.error('Error inserting message:', messageError);
            throw messageError;
        }

        const msgId = message[0]?.id;

        // Insert media if provided
        if (media && media.url) {
            const { error: mediaError } = await supabase.from('message_media')
                .insert({
                    message_id: msgId,
                    url: media.url,
                    media_type: media.type
                });

            if (mediaError) {
                console.error('Error inserting media:', mediaError);
                throw mediaError;
            }
        }
        return conversationId
    } else {
        // Insert message into existing conversation
        const { data: message, error: messageError } = await supabase.from('messages')
            .insert({
                conversation_id: existingConversationId,
                sender_id: user_two_id,
                content
            })
            .select();

        if (messageError) {
            console.error('Error inserting message into existing conversation:', messageError);
            throw messageError;
        }

        const msgId = message[0]?.id;

        // Insert media if provided
        if (media && media.url) {
            const { error: mediaError } = await supabase.from('message_media')
                .insert({
                    message_id: msgId,
                    url: media.url,
                    media_type: media.type
                });

            if (mediaError) {
                console.error('Error inserting media into existing message:', mediaError);
                throw mediaError;
            }
        }
    }
}

export async function markAsRead(notification:NotificationsProps) {
    const supabase = await createClient();
    if(notification?.is_read){
        console.log('notification already read');
        return
    }else{
     const{data,error} =   await supabase?.from('notifications')
        .update({is_read:true})
        .eq('id',notification?.id)
        .select()
        console.log(error);
        console.log(data);
        
    }
}