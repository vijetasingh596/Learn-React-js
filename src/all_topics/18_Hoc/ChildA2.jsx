import React from 'react'
import Hoc from './Hoc'

const ChildA2 = (props) => {
    console.log(props);
    
  return (
    <div>
        <h1>ChildA2</h1>
    </div>
  )
}

export default Hoc(ChildA2)