import React, { useState } from 'react'
import { useEffect } from 'react';
import style from './fetchProduct.module.css'

const FetchProduct = () => {
    let[products,setProducts]=useState([])
  async  function getProduct(){
        let resp=await fetch("https://fakestoreapi.in/api/products");
        let data=await resp.json();
        // console.log(data);//returning {[],[]}
        setProducts(data.products) //storing data in state of array format
    }
useEffect(()=>{
    getProduct()
})
  return (
    <div>
        <h1>FetchProduct</h1>
        <section id={style.mainConatiner}>
            {
            products.map((product,idx)=>{
                return(
                    <div key={idx} className={style.container}>
                        <h1>{product.id}</h1>
                        <img src={product.image} alt={product.title} height={400} width={300}/>
                        <h1>{product.price}</h1>
                        <p>{product.description}</p>
                    </div>
                )
            })
        }
        </section>
    </div>
  )
}

export default FetchProduct