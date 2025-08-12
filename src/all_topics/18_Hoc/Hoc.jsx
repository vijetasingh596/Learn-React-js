import React from 'react'

const Hoc = (Wrapper) => {
    let data="hello react"
  return ()=>{
    return (
        <Wrapper data={data}/>
    )
  }
}

export default Hoc