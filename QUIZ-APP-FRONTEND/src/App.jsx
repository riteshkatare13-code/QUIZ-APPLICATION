import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import { Home, Login, Quiz, Result, SignUp } from './pages'
import { Route, Routes } from 'react-router-dom'



function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/auth/login" element={<Login />}></Route>
        <Route path="/quiz" element={<Quiz />}></Route>
        <Route path="/result" element={<Result />}></Route>
        <Route path="/signup" element={<SignUp />}></Route>
      </Routes>
    </>
  )
}

export default App
