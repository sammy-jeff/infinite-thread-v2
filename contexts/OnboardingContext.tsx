'use client'

import { createContext, ReactNode, useState, Dispatch, SetStateAction } from "react"

// Define the interface for the context
interface OnBoardingContextType {
    loginData: {
        email: string
        password: string
    }
    setLoginData: Dispatch<SetStateAction<{ email: string; password: string }>>
    currentStep: number
    setCurrentStep: Dispatch<SetStateAction<number>>
}

// Create the context with a default value
export const OnBoardingContext = createContext<OnBoardingContextType | undefined>(undefined)

const OnBoardingProvider = ({children}: {children: ReactNode}) => {
   const [loginData, setLoginData] = useState({ email: '', password: '' })
   const [currentStep, setCurrentStep] = useState(1)

    return (
        <OnBoardingContext.Provider value={{ loginData, setLoginData, currentStep, setCurrentStep }}>
            {children}
        </OnBoardingContext.Provider>
    )
}

export default OnBoardingProvider
