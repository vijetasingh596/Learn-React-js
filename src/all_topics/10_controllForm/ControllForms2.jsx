import React, { useState } from 'react'

const ControllForms2 = () => {
    let [sighnUpUser,setSighupUser]=useState({
        username:"",
        email:"",
        password:""
    })
    const handleChange=(e)=>{
        let {name,value}=e.target
        setSighupUser({...sighnUpUser,[name]:value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(sighnUpUser);   
    }

  return (
    <div>
        <h1>ControllForms2</h1>
        <form onSubmit={handleSubmit}>
            <input type="text"
            placeholder='Username'
            onChange={handleChange}
            value={sighnUpUser.name}
            id='username'
            name='username'
             />
             <br /><br />
             <input type="text"
             placeholder='Email'
             onChange={handleChange}
             value={sighnUpUser.email}
             id='email'
             name='email'
             />
             <br /><br />
             <input type="text" 
             placeholder='Password'
             onChange={handleChange}
             value={sighnUpUser.password}
             id='password'
             name='password'
             />
             <br /><br />
             <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default ControllForms2