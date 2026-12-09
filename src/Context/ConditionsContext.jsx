import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import { getConditions } from '../api'

export const ConditionsContext = createContext()

export const ConditionsProvider = ({children}) => {
  const [Conditions, setConditions] = useState(null)
  useEffect(() => {
    getConditions().then(setConditions)
  }, [])
      
    return (
    <ConditionsContext.Provider value={{Conditions, setConditions}}>
        {children}
    </ConditionsContext.Provider>
  )
}
