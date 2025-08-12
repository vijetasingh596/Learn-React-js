import React, { useMemo, useState } from 'react'
import MemoChild from './MemoChild'

const MemoExample = (props) => {
    const[add,setAdd]=useState(0)
    const[minus,setMinus]=useState(100)

   const double=()=>{
    console.log("double method running");
    return add*2
   }

   const memoizedValue=useMemo(()=>{
      return add*2;
   },[add])

  return (
    <div>
        <h1>Add : {add}</h1>
        <button onClick={()=>setAdd(add+1)}>Increment</button>
        <hr />
        <h1>Minus : {minus}</h1>
        <button onClick={()=>setMinus(minus-1)}>Decrement</button>
        <hr />
         <h1>Double : {memoizedValue}</h1>
        <MemoChild/>
    </div>
  )
}

export default MemoExample