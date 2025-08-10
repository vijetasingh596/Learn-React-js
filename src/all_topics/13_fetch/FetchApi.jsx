import React, { useEffect } from 'react'
import { useState } from 'react';

const FetchApi = () => {
    let [product,setProduct]=useState([])

  async  function getProducts(){
       let responce=await fetch("https://fakestoreapi.in/api/products");
       let data=await responce.json();
       console.log(data);
       setProduct(data)//storing data in state 
    }
    useEffect(()=>{
        getProducts();
    },[])
  return (
    <div>
        <h1>FetchApi</h1>
        {
           product.length===0?<h3>loding...</h3>: product.map((ele,idx)=>{
               return(
                <div key={idx}>
                   <img  src={ele.image} alt="" height={200} width={200}/>
                   <h1>{ele.title}</h1>
                </div>
               )
            })
        }
    </div>
  )
}

export default FetchApi