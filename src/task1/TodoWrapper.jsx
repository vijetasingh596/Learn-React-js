import React, { useState } from 'react'
import CreateTodo from './CreateTodo'
import DisplayTodo from './DisplayTodo'

const TodoWrapper = () => {
    const[todo,settodo]=useState("")

    const[alltodo,setAllTodos]=useState([]);
    const handletodo=(e)=>settodo(e.target.value);

    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(todo);
       
        let newTodo={
            id:Date.now(),
            Text:todo,
        }
        console.log(newTodo);
        setAllTodos(...alltodo,newTodo)
        settodo("")
    }
  return (
    <div>
        <h2>TodoWrapper</h2>
        <CreateTodo todo={todo} handletodo={handletodo} handleSubmit={handleSubmit} />

        <DisplayTodo alltodos={alltodo}/>
    </div>
  )
}

export default TodoWrapper