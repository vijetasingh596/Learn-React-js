import React from 'react'

const Card = ({cardCount}) => {
  return (
    <div>
        <h1>My Card <sub>{cardCount}0</sub></h1>
    </div>
  )
}

export default Card