import React, { memo } from 'react'

const MemoChild = () => {
    console.log("this is MemoChild");
    
  return (
    <div>MemoChild</div>
  )
}

export default memo(MemoChild)