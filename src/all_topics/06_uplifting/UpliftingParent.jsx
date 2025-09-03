import React, { useState } from 'react'
import Card from './Card';
import Button from './Button';

const UpliftingParent = () => {
    let [cardCount,setCount]=useState(1);
  return (
    <div>
        <h1>UpliftingParent</h1>
        <Card cardCount={cardCount}/>
        <Button setCount={setCount}/>
    </div>
  )
}

export default UpliftingParent