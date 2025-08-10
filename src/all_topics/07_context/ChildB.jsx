import React, { useContext } from 'react'
import { myContextStore } from './Context1'

function ChildB() {
    let data=useContext(myContextStore)
  return (
    <div>
        <h1>{data}</h1>
    </div>
  )
}

export default ChildB