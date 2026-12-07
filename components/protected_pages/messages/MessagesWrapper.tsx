'use client'

import ModalOverlay from "@/components/ui/ModalOverlay"
import { useParams } from "next/navigation"
import { ReactNode, useState } from "react"
import SearchUser from "./SearchUser"
import EmptyConversation from "./EmptyConversation"

const MessagesWrapper = ({children}:{children:ReactNode}) => {
    const {message} = useParams()
     const [modal,setModal] = useState(false)
     
  return (
    <div className={`text-white ${message&&'fixed top-0 left-0 right-0 bottom-0'} lg:relative lg:flex-1 lg:border-r lg:border-r-[#2F3336]`}>
        {message?children:<>
            <div className="hidden lg:block w-full h-full">
            <EmptyConversation setModal={setModal}/>
            </div>
            {modal&&<ModalOverlay>
                    <SearchUser setModal={setModal}/>
                </ModalOverlay>}
        </>}
      </div>
  )
}

export default MessagesWrapper