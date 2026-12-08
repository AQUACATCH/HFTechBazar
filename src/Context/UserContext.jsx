import { onAuthStateChanged, signOut } from 'firebase/auth'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import { auth } from '../firebase'

export const UserContext = createContext()

export const UserContextProvider = ({children}) => {
    const [user, setUser] = useState(null)
    useEffect(() => {
      const unsubscribe=onAuthStateChanged(auth, (currentuser)=> setUser(currentuser))
    
      return () => unsubscribe()
    }, [])
    
    const logoutUser= async()=>{
        await signOut(auth)
    }
  return (
    <UserContext.Provider value={{user, logoutUser, isLoggedIn:!!user}}>
        {children}
    </UserContext.Provider>
  )
}
