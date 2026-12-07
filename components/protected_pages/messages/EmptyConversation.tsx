import React, { Dispatch, SetStateAction } from 'react'

const EmptyConversation = ({setModal}:{setModal:Dispatch<SetStateAction<boolean>>}) => {
  return (
    <div className="h-full lg:flex justify-center items-center px-7">
                <div className="space-y-3">
                <h2 className="text-[31px] font-bold text-start">Select a Message</h2>
                <p className="text-[14px] text-[#71767b] font-semibold max-w-[70%]">Choose from your existing conversations, start a new one, or just keep swimming.</p>
                <button onClick={()=>setModal(true)} className="w-[177px] h-[52px] rounded-full bg-[#116466] text-[14px] font-semibold">New Message</button>
                </div>
                
            </div>
  )
}

export default EmptyConversation