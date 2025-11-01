import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Update = () => {
     const[data,setData]=useState({
            title:"",
            price:"",
            description:"",
            categoryId:"",
            images:["https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSt-Ysalhd0LUxRbS2OQmdQ2lZHzEglyeYdVDpwLNOnf0jDTZtKnEn68SLwhKmeEBEuTdLZZ-Sp6kzQ0LPBD-DS5NTL6BRoiKdnk8nmJXa3m_n79Y6CzZ5twA"]
        })
    const{id}=useParams();
    useEffect(()=>{
        async function fetch(){
            const{data}=await axios.get(`https://api.escuelajs.co/api/v1/products/${id}`)
            // console.log(data);
            setData({...data})
            

        }
        fetch();
    },[])
  return (
    <div>Update</div>
  )
}

export default Update