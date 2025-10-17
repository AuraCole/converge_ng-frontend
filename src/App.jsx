import React from 'react'
import './App.css'
import { Routes, Route } from 'react-router'

import Login  from './pages/login.jsx'
import Signup from './pages/Onboarding/signup.jsx'
import { BrowserRouter } from 'react-router'
import ForgotPassword from './pages/ForgotPassword.jsx'

function App() {
  

  return (
  <BrowserRouter>
    <Routes>
      <Route>
        <Route path='/' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/forgotpassword' element={<ForgotPassword/>}/>
      </Route>
    </Routes>
    
  </BrowserRouter>
  
  )
}

export default App
