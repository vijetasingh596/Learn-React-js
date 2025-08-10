import { useState } from "react"

const StatesInFbc=()=>{

   let [state,setState]= useState();
   console.log(state);
   console.log(setState);
   const handlestate=()=>{
    setState("hello react")
   }
    return (
        <div>
            <h1>this is fucnction based componet of states {state}</h1>
            <button onClick={handlestate}>update state</button>
        </div>
    )
}
export default StatesInFbc;