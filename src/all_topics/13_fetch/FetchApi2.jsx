import React, { useEffect, useState } from 'react'

const FetchApi2 = () => {
   let[countrie,setCountries]=useState([])
   async function getfetch(){
   let responce=await fetch("https://xcountries-backend.azurewebsites.net/all")
   let data=await responce.json()
//    console.log(data);
   setCountries(data)
  }
useEffect(()=>{
    getfetch();
},[])
  return (
    <div>
        <h1>FetchApi2</h1>
        <section style={{display:"flex", justifyContent:"space-evenly", flexWrap:"wrap", gap:"50px"}}>
            {
            countrie.length===0?<h1>loding...</h1>:countrie.map((country,idx)=>{
              return(
                <div key={idx}>
                    <img src={country.flag} alt={country.abbr} />
                    <h1>{country.name}</h1>
                </div>
              )
            })
        }
        </section>
    </div>
  )
}

export default FetchApi2