import React, { createContext, useEffect, useState } from 'react'
export const ThemeContext=createContext()

const ThemeContextProvider = () => {

      const [theme ,settheme] =useState('dark')

      useEffect(()=>{
            if(theme==='dark')
                  document.documentElement.classList

      }, [theme])

  return (
    <div>
      
    </div>
  )
}

export default ThemeContextProvider;
