import React, { useRef } from 'react'

const UnControllForm = () => {
    let email=useRef("")
    let password=useRef("")

    const handleSubmit=(e)=>{
        e.preventDefault();

        let user={
            email:email.current.value,
            password:password.current.value
        }
        console.log(user);
        email=""
        password=""
    }
  return (
    <div>
        <h1>UnControllForm</h1>

        <form onSubmit={handleSubmit}>
            <input type="text" placeholder='Email' ref={email}/><br /><br />
            <input type="text" placeholder='password'ref={password} /><br /><br />
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default UnControllForm