import React, { ReactNode } from 'react'

const ModalOverlay = ({children}:{children:ReactNode}) => {
  return (
    <div className={`fixed left-0 top-0 bottom-0 min-h-screen bg-[#5b708366] z-20 w-full flex justify-center items-center`}>{children}</div>
  )
}

export default ModalOverlay