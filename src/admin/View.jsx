import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const View = () => {
    const[data,setData]=useState([]);
    useEffect(()=>{
        async function fetch(){
            try {
              const {data}=await axios.get("https://api.escuelajs.co/api/v1/products");  
              console.log(data);
              setData(data)
              
            } catch (error) {
                console.log(error);
                
            }
        }
        fetch();
    },[data])
    const handleDelete=async(id)=>{
      await axios.delete(`https://api.escuelajs.co/api/v1/products/${id}`);
    }    
    const navigate=useNavigate();
  return (
  <>
  <h1>Product Details:</h1>{

 
  data.map((x)=>{
     return(
        <>
        <img src={x.category.image} alt=""/>
        <h2>{x.category.name}</h2>
        <h2>{x.price}</h2>
        <h2>{x.title}</h2>
        <button onClick={()=>{
          navigate(`/admin/update/${x.id}`)
        }}>Edit</button>

        <button onClick={()=>{
          handleDelete(x.id)
        }}>Delete</button>
        </>

     )
  })
}
  </>
  )
}

export default View