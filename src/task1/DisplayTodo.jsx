import React from 'react'

const DisplayTodo = (props) => {
    let [alltodos]=props
  return (
    <div>
       {alltodos.length==0?(<h1>no todo availble</h1>):(

        alltodos.map((todo)=>{
            return(
                <div key={todo.id}>
                    <h1>{todo.text}</h1>
                    <button>delete</button>
                    <button>update</button>
                </div>
            )
        })
       )}
    </div>
  )
}

export default DisplayTodo