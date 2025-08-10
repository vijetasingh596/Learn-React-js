import React from 'react'

const Child1A = (props) => {
  console.log(props);
  
  return (
    <div>
        <h1>Child1A</h1>
        {props.children}
    </div>
  )
}

export default Child1A