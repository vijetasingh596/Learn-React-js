import React from 'react'

const CreateTodo = (props) => {
    let [todo,handletodo,handleSubmit]=props
  return (
    <div>
        <h1>CreateTodo</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" value={todo} onChange={handletodo} />
            <button>add todo</button>
        </form>
    </div>
  )
}

export default CreateTodo