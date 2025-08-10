import React from 'react'
import style from './card.module.css'//css import here 

const Card = () => {
  return (
    <div id={style.container}>
        <h1 className={style.heading}>john Doe</h1>
        <img className={style.imgeContainer} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGF8FwEQcN76kLjRHfGta7dnHHM0BgeFQ7Wg&s" alt="" />
    </div>
  )
}

export default Card