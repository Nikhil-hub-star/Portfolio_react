import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';

const Create = () => {
    const[product,setProduct]=useState({
        title:"",
        price:"",
        description:"",
        categoryId:"",
        images:["https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSt-Ysalhd0LUxRbS2OQmdQ2lZHzEglyeYdVDpwLNOnf0jDTZtKnEn68SLwhKmeEBEuTdLZZ-Sp6kzQ0LPBD-DS5NTL6BRoiKdnk8nmJXa3m_n79Y6CzZ5twA"]
    })
    const navigate=useNavigate();
    const handleChange=(e)=>{
        const{name,value}=e.target;
        setProduct({...product,[name]:value})
    }
    const handleSubmit=async(e)=>{
        try {
            e.preventDefault();
            await axios.post("https://api.escuelajs.co/api/v1/products/",product);
            toast.success("data stored....");
            navigate("/admin/view")
            return;
        } catch (error) {
            console.log(error);
            
        }
    }
  return (
    <>
    <form action="">
        <fieldset>
            <legend>Create Product</legend>
            <table>
                <tbody>
                    <tr>
                        <td>
                            <label htmlFor="">Title:</label>
                        </td>
                        <td>
                            <input type="text" name="title" id="title" onChange={handleChange}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <label htmlFor="">Product Price:</label>
                        </td>
                        <td>
                            <input type="text" name="price" id="price" onChange={handleChange}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <label htmlFor="">Product Description:</label>
                        </td>
                        <td>
                            <input type="text" name="description" id="description" onChange={handleChange}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <label htmlFor="">Product categoryId:</label>
                        </td>
                        <td>
                            <input type="text" name="categoryId" id="categoryId" onChange={handleChange}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <button type="submit" onClick={handleSubmit}>Create</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </fieldset>
    </form>
    
    </>
  )
}

export default Create