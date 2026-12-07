'use client'

import { createContext, ReactNode, useState, Dispatch, SetStateAction } from "react"

// Define the interface for the context
export interface CreateAccountContextType {
    signUpData: {
        email: string,
        password: string,
        username:string
    };
    setSignUpData: Dispatch<SetStateAction<{ email: string; password: string,username:string }>>;
    currentstep: number;
    setCurrentstep: Dispatch<SetStateAction<number>>
}

// Create the context with a default value
export const CreateAccountContext = createContext<CreateAccountContextType | undefined>(undefined)

const CreateAccountProvider = ({children}: {children: ReactNode}) => {
   const [signUpData, setSignUpData] = useState({ email: '', password: '',username:'' })
   const [currentstep, setCurrentstep] = useState(1)

    return (
        <CreateAccountContext.Provider value={{ signUpData, setSignUpData, currentstep, setCurrentstep }}>
            {children}
        </CreateAccountContext.Provider>
    )
}

export default CreateAccountProvider
