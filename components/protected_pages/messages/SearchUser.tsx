'use client'
import { UserObject } from '@/lib/types'
import { Loader, Search, X } from 'lucide-react'
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'
import SingleUser from './SingleUser'
const SearchUser = ({ setModal }: { setModal: Dispatch<SetStateAction<boolean>> }) => {
    const [text, setText] = useState('')
    const [users, setUsers] = useState<UserObject[]>([])
    const [debouncedText, setDebouncedText] = useState('')
    const [isLoading,setIsloading] = useState(false)

    const {signal}= new AbortController()
    // Debounce Effect
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedText(text)
        }, 500)

        return () => {
            clearTimeout(handler)
        }
    }, [text])

    const performSearch = async () => {
        setIsloading(true)
        if (debouncedText.length < 1) {
            console.log('No you can\'t run this function')
            setIsloading(false)
            return
        }
        try {
            console.log('I am hitting this request!!')
            const response = await fetch(`/api/searchusers?query=${debouncedText}`,{signal})
            const result = await response?.json()
            console.log(result)
            setUsers(result)
        } catch (error) {
            console.error('Error fetching users:', error)
        }
        finally{
            setIsloading(false)
        }
    }

    useEffect(() => {
        let isMounted = true
        console.log('Debounced Text:', debouncedText)
        if (isMounted) performSearch()
        return () => {
            isMounted = false
        }
    }, [debouncedText])

    console.log(users)

    return (
        <div className="min-h-[500px] lg:max-h-[600px] bg-black lg:w-[700px] max-h-screen w-full p-3 flex flex-col gap-y-4 border-b border-b-[#2f3336] rounded-md">
            <button type="button" onClick={() => setModal(false)}>
                <X size={20} color="#e7e9ea" />
            </button>
            <div className="flex gap-x-2 items-center border-b border-b-[#71767b] py-4">
                <Search size={18} color="#116466" />
                <input
                    className="flex-1 bg-inherit outline-none text-[#71767b]"
                    value={text}
                    placeholder="search people"
                    onChange={(e) => setText(e.target.value)}
                />
            </div>
            {
                isLoading&&<Loader size={25} color='#116466' className='animate-spin mx-auto'/>
            }
            <div className='text-white flex-1 h-full overflow-auto space-y-5'>
               {
                !users?.length?<h2>No User Found</h2>:users?.map((user:UserObject)=><SingleUser key={user?.id} user={user} setModal={setModal}/>)
               }
            </div>
        </div>
    )
}

export default SearchUser
