import React, { useCallback, useContext } from 'react'
import { globleContext } from './Context2'

const ChildZ = () => {
    let val=useContext(globleContext)
  return (
    <div>
        <h1>ChildZ {val}</h1>
       
    </div>
  )
}

export default ChildZ