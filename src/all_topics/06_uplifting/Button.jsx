import React from 'react'

const Button = ({setCount}) => {
    const handleCard=()=>{
        setCount((preState)=>preState+1)
    }
  return (
    <div>

       <button onClick={()=>handleCard()}>add to card</button>
    </div>
  )
}

export default Button