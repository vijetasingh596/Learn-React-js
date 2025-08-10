import React, { useEffect, useState } from 'react'
import style from './FetchTask1.module.css'
const FetchTask1 = () => {
    
    const[selectedCountry,setSelectedCountry]=useState("")
    const[selectedState,setSelectedState]=useState("");
    const[selectedCity,setSelectedCity]=useState("")
    
    //! is state enable/disable
    const[isStateEnable,setStateDisable]=useState(true)
    const[isCityEnable,setCityDisable]=useState(true)
    //!to store all api data
    const[allCountries,setAllCoutry]=useState([]);
    const[allStates,setAllState]=useState([])

   
    //!get Countries
    useEffect(()=>{
       async function getCountries(){
           let resp=await fetch("https://crio-location-selector.onrender.com/countries");
           let Coutrydata=await resp.json();
           console.log(Coutrydata);
           setAllCoutry(Coutrydata)
        }
        getCountries()
    },[])
    //! get State
    useEffect(()=>{
        if(!selectedCountry)return
        setStateDisable(false);
      async  function getState(){
            let resp=await fetch(`https://crio-location-selector.onrender.com/country=${selectedCountry}/states`)
            let stateData=await resp.json();
            console.log(stateData);  
            setAllState(stateData)
        }
         getState();
    },[setSelectedCountry])
  return (
    <div className={style.mainContainer}>
        <h1>FetchTask 1</h1>
        <section className={style.container}>
            <select name="country" id="country" value={selectedCountry} onChange={(e)=>setSelectedCountry(e.target.value)}>
                <option value="">select country</option>
                {
                    allCountries.map((countryName,idx)=>{
                        return <option value={countryName} key={idx}>{countryName}</option>
                    })
                }
            </select>
            <select name="state" id="state" value={selectedState} onChange={(e)=>setSelectedState(e.target.value)} disabled={isStateEnable}>
                <option value="">select state</option>
                {
                    allStates.map((stateName,idx)=>{
                        return <option value={stateName} key={idx}>{stateName}</option>
                    })
                }
            </select>
             <select name="city" id="city" value={selectedCity} onChange={(e)=>setSelectedCity(e.target.value)} disabled={isCityEnable}>
                <option value="">select city</option>
            </select>
        </section>
    </div>
  )
}

export default FetchTask1