import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Mainlayout from './layouts/main-layout'
import AuthLayout from './layouts/auth-layout'

const App = () => {
  return (
    <div>
           <Routes>
            <Route path='*'      Component={Mainlayout}/>
            <Route path='auth/*' Component={AuthLayout} />
           </Routes>
    </div>
  )                   
}               

export default App
