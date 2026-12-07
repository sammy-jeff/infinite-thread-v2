'use client'

import { User } from "@supabase/supabase-js"
import { create } from "zustand"

interface UserStore{
    user:User|null,
    setUser:(payload:User)=>void
}

export const userState = create<UserStore>((set)=>({
    user:null,
    setUser:(payload)=>set((state)=>({
        user:{
            ...payload, 
        }
    }))
}))