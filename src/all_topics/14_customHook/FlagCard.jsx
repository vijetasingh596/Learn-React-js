import React from 'react'

const FlagCard = ({ele}) => {
  return (
    <div>
      <img src={ele.image} alt={ele.abbr} height={300} width={200} />
      <h1>{ele.name}</h1>
    </div>
  )
}

export default FlagCard