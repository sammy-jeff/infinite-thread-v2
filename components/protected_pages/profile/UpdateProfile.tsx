'use client'
import { ArrowLeft, Camera, LoaderIcon, Trash2 } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import userAvatar from '@/assets/user_avatar.png'
import FloatingLabelInput from "@/components/auth_components/FloatingInput"
import headerPlaceholder from '@/assets/placeholder-image-blue-landscape.png'
import { createClient } from "@/utils/supabase/client"
import { ChangeEvent, FormEvent, useEffect, useState, useTransition } from "react"
import { User } from "@supabase/supabase-js"
import { deletePicture, updateUser } from "@/app/actions"
import useUploadUserProfilePic from "@/customs/useUploadUserProfilePic"
import { useToast } from "@/hooks/use-toast"

const UpdateProfile = ({user}:{user:any}) => {
    const router = useRouter()
    const [avatar, setAvatar] = useState<File | null | any>(null)
    const [headerFile,setHeaderFile] = useState<File | null |any>(null)
    const [img,setImg] = useState(user?.useravatar)
    const [headerImg,setHeaderImg] = useState(user?.header)
    const [isPending,startTransition]=useTransition()
    const [imgPending,startImgTransition] = useTransition()
    const [headerPending,setHeaderTransition] = useTransition()
    const [delHeaderPending,startDelHeaderTransition]= useTransition()
    const [delAvtPending,startDelAvtTransition] = useTransition()
    const {toast} = useToast()
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setAvatar(file)
        }
    }
    const handleChangeHeader = (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) {
          setHeaderFile(file)
      }
  }
    
    const [profile,setProfile] = useState({
      username:user?.username,
      bio:user?.bio,
      website:user?.website
    })
    const handleProfile = (e:ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{
      const {name,value} = e.target;
      setProfile((prev)=>({...prev,[name]:value}))
    }
   
    useUploadUserProfilePic('avatars','public',avatar,img,setImg,startImgTransition,user,user?.userAvatar)
    useUploadUserProfilePic('avatars','headers',headerFile,headerImg,setHeaderImg,setHeaderTransition,user,user?.header
    )
    const handleSubmit = async(e:FormEvent<HTMLFormElement>)=>{
      e.preventDefault()
      startTransition(()=>{
        updateUser(profile?.username,profile?.bio,img,headerImg,profile.website)
        .then(res=>{
          if (res.success) {
            router.push(`/${user?.id}/${user?.username}`)
          }
          else{
            console.log(res.error);
            toast({
              title:'Uh oh! Something went wrong',
              variant:'destructive',
              description:<h3>{res.error}</h3>
            }) 
          }
        })
        .catch((err)=>{
          console.log(err);
          
        })
      })
    }
    const deleteUserAvatar =  ()=>{
      startDelAvtTransition(()=>{
        deletePicture('public',user?.useravatar,'userAvatar')
      .then((res)=>{
        if (res.success) {
          setImg('')
        }
      })
      .catch(err=>console.log(err))
      })
    }
    const deleteUserHeader = async ()=>{
      startDelHeaderTransition(()=>{
        deletePicture('headers',user?.header,'header')
      .then((res)=>{
        if (res.success) {
          setHeaderImg('')
        }
      })
      .catch(err=>console.log(err))
      })
    }
    return (
        <form className="h-screen lg:h-[550px] w-[min(100%,600px)] bg-black rounded-2xl flex flex-col" onSubmit={handleSubmit}>
            <div className='flex-[0.15] h-full flex items-center px-3 gap-x-5'>
                <button type="button" onClick={() => {
                    router.back()
                }}><ArrowLeft size={20} color='#e7e9ea' /></button>
                <h2 className="text-[#e7e9ea] font-semibold text-[clamp(18px,2vw,20px)] flex-1">Edit profile</h2>
                <button type='submit' className={`${isPending&&'opacity-35'} bg-[#e7e9ea] font-semibold text-[clamp(14px,2vw,16px)] px-3 py-[2px] rounded-full`} disabled={isPending}>{isPending?'saving...':'save'}</button>
            </div>
            <div className='flex-1 h-full max-h-full overflow-y-auto py-2'>
                <div className={`${headerPending&&'opacity-50'} group w-full h-[150px] lg:h-[200px] flex justify-center items-center relative`}>
                    {/* TODO */}
                    <Image src={headerImg||user?.header||headerPlaceholder} fill alt="header picture" className="object-cover w-full h-full"/>
                    <div className="absolute flex justify-center items-center">
                        <label htmlFor="header"  className={`${headerPending&&'pointer-events-none'} cursor-pointer`} aria-disabled={headerPending}><Camera size={25} color="#e7e9ea"/></label>
                        {user?.header&&<button type="button" onClick={deleteUserHeader} className="opacity-0 group-hover:opacity-100 text-destructive font-bold" disabled={delHeaderPending}>{delHeaderPending?<LoaderIcon size={25} className="animate-spin" color="#116466"/>:<Trash2 size={25}/>}</button>}
                        <input type="file" accept="image/jpeg,image/png"  id="header" className="hidden" onChange={handleChangeHeader} />
                    </div>
                </div>
                <div className="px-3 space-y-4">
                <div className="group relative -mt-[70px] h-[120px] w-[120px] p-1 bg-black rounded-full flex justify-center items-center">
                  <Image 
                      src={img || user?.useravatar|| userAvatar} 
                      alt="avatar" 
                      fill 
                      className={`${imgPending&&'opacity-15'} h-full w-full object-cover rounded-full`} 
                  />
                  <label 
                      htmlFor="profile" 
                      className={`${imgPending&&'pointer-events-none'} w-fit text-[#e7e9ea] h-fit p-1 rounded-full absolute  cursor-pointer flex items-center`} aria-disabled={imgPending}
                  >
                      <Camera size={25} />
                      <input 
                          type="file" 
                          accept="image/jpeg,image/png" 
                          className="hidden" 
                          id="profile" 
                          onChange={handleChange} 
                      />
                  </label>
                  {user?.useravatar&&<button type="button" onClick={deleteUserAvatar} className="hidden group-hover:block text-destructive font-bold absolute top-0 left-0">{delAvtPending?<LoaderIcon size={25} className="animate-spin" color="#116466"/>:<Trash2 size={25}/>}</button>}
                  
              </div>

                    <FloatingLabelInput label="Name" name="username" value={profile.username} onChange={handleProfile}/>
                    <textarea name="bio" value={profile?.bio} className="w-full h-[80px] p-3 bg-transparent rounded-[8px] outline-none text-[0.9rem] textArea_update text-[#e7e9ea] placeholder:text-[#71767b] placeholder:text-[1.1rem] focus:border-[#116466] focus:border-[2px]" placeholder="Bio"  onChange={handleProfile}/>
                    <FloatingLabelInput type="url" label="Website" value={profile?.website} name="website"  onChange={handleProfile}/>
                </div>
            </div>
        </form>
    )
}

export default UpdateProfile
