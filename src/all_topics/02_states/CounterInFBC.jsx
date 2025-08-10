import { useState } from "react"

const CounterInFBC=()=>{

    let [count,updateCount] =useState(0);//return array[ud,f]
    const increase=()=>{
        updateCount(count+1);
    }
    let decrease=()=>{
        if(count>0)
            updateCount(count-1)
    }
    let reset=()=>{
        updateCount(0)
    }
    return(
        <div>
            <h1>counter in function based {count}</h1>
            <button onClick={increase}>increase</button>
            <button onClick={decrease}>decrease</button>
            <button onClick={reset}>reset</button>
        </div>
    )
}
export default CounterInFBC