import React, { useState } from 'react'

function ToDoList() {

    const [ tasks, setTasks ] = useState([]);
    const [ input, setInput ] = useState("");

    const addTask = () => {

        if(input.trim() === "") return;

        const newTask = {
            id : Date.now(),
            task : input,
            completed : true
        }
        
        setTasks([...tasks, newTask]);
        setInput("");
    }

    const deletTask = (id) => {
       
        setTasks(tasks.filter((task) => task.id !== id));

    }

  return (
    <>
    <div>ToDoList</div>

    <p> Task Name : </p> <input type="text" value={input} onChange={(e)=> setInput(e.target.value)} placeholder='Enter Task Here...' ></input>
    <button onClick={addTask}>Create</button> 


    <p>To-Do List</p>

    <ul>
        {
            tasks.map( (e)=> (
               <li key={e.id}> {e.task}  <button onClick={() => {deletTask(e.id)} } > Delete</button> </li>

            )
            )
        }

    </ul>

    </>
  )
}

export default ToDoList