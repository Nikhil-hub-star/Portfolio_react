import axios from 'axios';
import React, { useState } from 'react'
import styles from './register.module.css'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Register = () => {
    const navigate=useNavigate();
    const[register,setRegister]=useState({
        name:"",
        email:"",
        password:"",
        avatar:"https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT0DK7G4StXbLGO8OR8K6dvQu-mRsBOgyqpRe0GFuXHQ6O_5VcCBY0qN5gAEP0UpFxgJg3mG_e7OLfUaBrImOaU_t5mINZrpH6Ad-fSyRI"
    })
    const handleChange=(e)=>{
        const {name,value}=e.target;
        setRegister({...register,[name]:value})
    }
    const handleSubmit=async(e)=>{
        try{
            e.preventDefault();
            await axios.post(" https://api.escuelajs.co/api/v1/users/",register);
            // alert("data is successfully stored")
            navigate("/login")
            toast.success("registration is successfull")

        }catch(error){
            console.log(error);
            
        }
    }
  return (
    <>
    <form action="" className={styles.main}>
        <fieldset>
            <legend>Register</legend>
            <table>
                <tbody>
                    <tr>
                        <td>
                            <label htmlFor="">Name:</label>
                        </td>
                        <td>
                            <input type="text" name="name" id="name" onChange={handleChange}/>
                        </td>
                    </tr>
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
                            <button type="submit" onClick={handleSubmit}>Register</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </fieldset>

    </form>
    </>
  )
}

export default Register