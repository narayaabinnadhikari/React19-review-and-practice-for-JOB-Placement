import React from 'react'
import { useState } from 'react'

function Todos() {
 const [todos, setTodos]   = useState([])
 const [newTodo, setNewTodo] = useState("")
 function handleSubmit(e) {
    e.preventDefault();
    if(newTodo.trim()) {
        setTodos([...todos, newTodo])
        setNewTodo("")
    }
 }

 function handleChange(e) {
    setNewTodo(e.target.value)
 }
  return (
    <>
    <h2 style={{textDecoration: "underline"}}>Todo List</h2>
    {todos.map((t,i) => (
        <li key={i}>{t}</li>
    ))}
    <form onSubmit={handleSubmit}>
    <input id='todos' type='text' value={newTodo} onChange={handleChange} placeholder='Add a New one...' />
    <button>Submit</button>
    </form>
    </>
  )
}

export default Todos