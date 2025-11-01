import React from 'react'
import Login from './login/Login'
import Home from './home/Home'

const Protected = () => {
  return (
   <>
   {
    localStorage.getItem("token")?<Home/>:<Login/>
   }
   </>
  )
}

export default Protected