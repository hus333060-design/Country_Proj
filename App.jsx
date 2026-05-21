import React, { useEffect, useState } from 'react'
import { Header } from './componets/Header'
import Selector from './componets/Selector'
import Card from './componets/Card'
import { Outlet } from 'react-router-dom'
import './style.css'
import { theme } from './contexts/ThemeContext'
  
export const App = () => {
const [dark, setDark] = useState(
    JSON.parse(localStorage.getItem("dark")) || false
  );
  

  return (
   <theme.Provider value={[dark, setDark]}>
   <Header/>
   <Outlet/>
   </theme.Provider>
  )
}
