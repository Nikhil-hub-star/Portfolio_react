import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';

const Login = () => {
     const[login,setLogin]=useState({
        email:"",
        password:""
     })
     const navigate=useNavigate();
     const handleChange=(e)=>{
        const {name,value}=e.target;
        setLogin({...login,[name]:value})
     }
     const handleSubmit=async(e)=>{
        try{
          e.preventDefault();
          const {data}=await axios.post("https://api.escuelajs.co/api/v1/auth/login",login);
          window.localStorage.setItem("token",data.access_token)
          toast.success("login done....")

          if(localStorage.getItem("token")){
            navigate("/home")
          }
          return;
        }
        catch(error){
            toast.error("login failed")

        }
     }


  return (
    <>
   <form action="">
    <fieldset>
        <legend>login</legend>
        <table>
            <tbody>
            <tr>
                <td>
                    <label htmlFor="">Email:</label>
                </td>
                <td>
                    <input type="email" name="email" id="email" onChange={handleChange} />
                </td>
            </tr>
            <tr>
                <td>
                    <label htmlFor="">Password:</label>
                </td>
                <td>
                    <input type="password" name="password" id="password" onChange={handleChange} />
                </td>

            </tr>
            <tr>
                <td>
                    <button type="submit" onClick={handleSubmit}>login</button>
                </td>
            </tr>
            </tbody>
        </table>
    </fieldset>
   </form>
   </>
  )
}

export default Login