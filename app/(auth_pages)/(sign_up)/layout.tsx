import CreateAccountProvider from '@/contexts/CreateAccountContext'
import React, { ReactNode } from 'react'

const SignUpWrapper = ({children}:{children:ReactNode}) => {
  return <CreateAccountProvider>
    {children}
  </CreateAccountProvider>
}

export default SignUpWrapper