import React from 'react'
import { useApi } from './customHook'
import FlagCard from './FlagCard';

const Flags = () => {
    let FlagData=useApi("https://xcountries-backend.azurewebsites.net/all");
    console.log(FlagData);
  return (
    <div>
        <h1>Flags</h1>
        <section>
            {
                FlagData.length===0?(<h1>loading....</h1>):(FlagData.map((ele,idx)=>{
                 return  <FlagCard ele={ele} key={idx}/>
                }))
            }
        </section>
    </div>
  )
}

export default Flags