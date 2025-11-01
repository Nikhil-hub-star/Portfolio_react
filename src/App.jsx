import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Register from './register/Register'
import Login from './login/Login'
import Protected from './Protected'
import { ToastContainer } from 'react-toastify'
import Admin from './admin/Admin'
import Nav from './admin/Nav'
import Create from './admin/Create'
import View from './admin/View'
import Update from './admin/Update'
const router=createBrowserRouter([
    {
        path:"/",
        element:<Register/>
    },
    {
      path:"/login",
      element:<Login/>
    },
    {
      path:"/home",
      element:<Protected/>
    },
    {
      path:"/admin",
      element:<Admin/>,
      children:[
        {
          path:"/admin",
          element:<Nav/>,
          children:[
            {
              path:"/admin/create",
              element:<Create/>
            },
            {
              path:"/admin/view",
              element:<View/>
            },
            {
              path:"/admin/update/:id",
              element:<Update/>
            }
          ]
        },
      ]
    }
])
const App = () => {
  return (
    <>
    <ToastContainer position="top-right" style={{width:"350px",backgroundColor:"black",color:"white"}}></ToastContainer>
    <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App