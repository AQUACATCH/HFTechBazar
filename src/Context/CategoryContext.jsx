import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import { getCategories } from '../api'

export const CategoryContext = createContext()

export const CategoryContextProvider = ({children}) => {
  const [Categories, setCategories] = useState(null)
  useEffect(() => {
    getCategories().then(setCategories)
  }, [])
      
    return (
    <CategoryContext.Provider value={{Categories, setCategories}}>
        {children}
    </CategoryContext.Provider>
  )
}
