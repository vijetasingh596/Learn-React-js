import React, { useContext } from 'react'
import ChildB from './ChildB'
import { myContextStore } from './Context1'

function ChildA() {
    let ans=useContext(myContextStore)
  return (
    <div>
        <h1>ChildA  {ans}</h1>
        <ChildB/>
    </div>
  )
}

export default ChildA