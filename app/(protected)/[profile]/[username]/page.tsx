import ProfileHeader from '@/components/protected_pages/profile/ProfileHeader'
import { createClient } from '@/utils/supabase/server'
import { User } from '@supabase/supabase-js'
import { ArrowLeft, Calendar } from 'lucide-react'
import Image from 'next/image'
import userAvatar from '@/assets/user_avatar.png'
import Link from 'next/link'
import EditButton from '@/components/protected_pages/profile/EditButton'
import ModalOverlay from '@/components/ui/ModalOverlay'
import UpdateProfile from '@/components/protected_pages/profile/UpdateProfile'
import FollowButton from '@/components/protected_pages/profile/FollowButton'
import PostWrapper from '@/components/protected_pages/home/PostWrapper'

const ProfilePage =async ({params,searchParams}:{searchParams: { [key: string]: string | string[] | undefined },params:{profile:string,username:string}}) => {
    const {profile,username} =await params
    const {updateprofile,profile:profile_bool} =await searchParams
    const supabase =await createClient()
    const {data:user,error:userError} = await supabase.auth.getUser()
    const {data,error} =await supabase.from('user_profiles').select('*').eq('id',profile).single()
    // get followers count
    const {count:followersCount,error:followersCountError} = await supabase.from('followers').select('id',{count:'exact'}).eq('followed_id',data?.id)
    // get followings count
    const {count:followingsCount,error:followingCountError} = await supabase.from('followers').select('id',{count:'exact'}).eq('follower_id',data?.id)
    // get follow object
    const {data:follows,error:followsError} = await supabase.from('followers').select('followed_id').eq('follower_id',user?.user?.id).eq('followed_id',data?.id).single()
  
    // Convert the string to a Date object
    const date = new Date(data?.created_at as any);
    // console.log(follows);
    
    // Format the date to display the month in words and year
    const formattedDate = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
    if (error) {
      throw new Error('Something went wrong! Please try again later')
    }

   
    
    
    
    
    
    
  return (
    <main className='relative'>
      <ProfileHeader user={data}/>
      <div className='relative w-full h-[200px] lg:h-[250px] bg-[#787c83]'>
          {data?.header&&<Image src={data?.header} fill alt='header picture' className='h-auto w-full object-cover'/>}
      </div>
      <div className='flex w-full justify-center border-b-[1px] border-b-gray-600 pb-6'>
          <div className='w-[95%] space-y-3'>
          <div className='relative py-2 flex justify-between'>
            <div className='relative -mt-[70px]  h-[120px] w-[120px] p-2 bg-black rounded-full'>
              <Image src={data?.useravatar||userAvatar} alt='avatar' fill className='h-auto w-full object-cover rounded-full'/>
            </div>
            <EditButton id={data?.id}/>
            <FollowButton id={data?.id} follows={follows}/>
          </div>
          <p className='text-[#e7e9ea] text-[clamp(18px,2vw,20px)] font-semibold'>@{data?.username||'Please wait'}</p>
          {data?.bio&&<p className='text-[#e7e9ea] text-[clamp(14px,2vw,16px)] font-semibold'>{data?.bio}</p>}
          <p className='text-[#71767b] text-[clamp(13px,2vw,15px)] font-medium flex gap-x-1 items-center'><Calendar size={18}/> <span>Joined {formattedDate}</span></p>
          {data?.website&&<a href={`${data?.website}`} className='text-[#116466] font-semibold text-[clamp(12px,2vw,14px)]' target='_blank'>{data?.website}</a>}
          <div className='flex text-[#e7e9ea] gap-x-6 text-[14px]'>
          <Link href={`/following/${data?.id}/${data?.username}`} className='hover:underline'>{followingsCount?followingsCount:0} <span className='text-[#71767b]'>Following</span></Link>
          <Link href={`/followers/${data?.id}/${data?.username}`} className='hover:underline'>{followersCount?followersCount:0} <span className='text-[#71767b]'>{followersCount===1?'Follower':'Followers'}</span></Link>
          </div>
          </div>
         
      </div>
      {updateprofile&&data?<ModalOverlay>
        <UpdateProfile user={data}/>
      </ModalOverlay>:null}
      <PostWrapper poster_id={profile} profile={profile_bool}/>
    </main>
  )
}

export default ProfilePage