import React from 'react'
import { useState,useEffect } from 'react'
import { FaTrash, FaEdit, FaCheckCircle } from "react-icons/fa";


const TodoApp = () => {
 const [input,setInput] = useState("")
  const [tasks,setTask] = useState(()=>{
    const loadTask = localStorage.getItem("TASK");
    return loadTask  ? JSON.parse(loadTask) : []
  })

  // edite state
  const [editId, setEditId] = useState(null);
  

  const handleTask = () =>{
    if(input.trim() === "") return

    if(editId === null){
     const newTask = {
        id: Date.now(),
        text: input, 
        completed: false
     }

     setTask([...tasks,newTask])
    }else{
      const updatedTask = tasks.map((item)=>{
        if(item.id === editId){
            return{
                ...item,
                text: input,
                completed: false
            }
        }
        setInput("")
        return item
      })
    
    
    setTask(updatedTask)
    setEditId(null)

  }
}
// handle delete

const handleDelete = (id) =>{
    let deletedTask = tasks.filter((item)=>{
        return item.id !== id;
    })

    setTask(deletedTask)
}

// handle edts butotn

const handleEdit = (id) =>{

    let findTaskk = tasks.find((item)=>{
        return item.id === id
    })
    setInput(findTaskk.text)
    setEditId(id)
    
}

// handle completed ask

const handleCompleted = (id) =>{
    let checked = tasks.map((item)=>{
        if(item.id === id){
            return{
                ...item,
                completed: !item.completed
            }
        }
        return item
    })
    setTask(checked)
}

// filter complete pending all

const completedTask = tasks.filter((item)=>{
    return item.completed === true;
})

const pendinTask = tasks.filter((item)=>{
    return item.completed === false;
})

// localStorage

useEffect(()=>{
    localStorage.setItem("TASK",JSON.stringify(tasks))
},[tasks])




return (
  <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 flex justify-center items-start p-5 md:p-10">

    <div className="bg-white p-5 md:p-8 w-full max-w-2xl rounded-2xl flex flex-col gap-6 shadow-2xl">

      {/* HEADER */}
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          React Todo App.
        </h1>
        <p className="text-gray-500 mt-2">
          Manage your daily tasks efficiently.
        </p>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-3 gap-3">

        <div className="flex flex-col items-center justify-center text-center shadow-sm p-4 rounded-xl bg-green-50 border border-green-200">
          <h1 className="text-green-700 text-3xl font-bold">{tasks.length}</h1>
          <h3 className="text-sm font-medium text-green-700">All Tasks</h3>
        </div>

        <div className="flex flex-col items-center justify-center p-4 shadow-sm bg-blue-50 border border-blue-200 rounded-xl text-center">
          <h1 className="text-blue-700 text-3xl font-bold">{completedTask.length}</h1>
          <h3 className="text-sm font-medium text-blue-700">Complete</h3>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl shadow-sm bg-orange-50 border border-orange-200 text-center p-4">
          <h1 className="text-orange-700 text-3xl font-bold">{pendinTask.length}</h1>
          <h3 className="text-sm font-medium text-orange-700">Pending</h3>
        </div>

      </div>

      {/* INPUT SECTION */}
      <div className="flex flex-col sm:flex-row gap-3">

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 min-w-0 border border-gray-300 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          type="text"
          placeholder="Enter your task..."
        />

        <button
          onClick={handleTask}
          className="bg-blue-600 px-6 py-3 rounded-xl text-white font-semibold cursor-pointer hover:bg-blue-700 active:scale-95 transition-all shadow-md"
        >
          {editId === null ? "ADD TASK" : "UPDATE TASK"}
        </button>

      </div>

      {/* TASK LIST */}
      <div className="flex flex-col gap-3">

        {tasks.map((item) => {
          return (
            <div
              key={item.id}
              className="flex justify-between gap-3 items-center bg-gray-50 border border-gray-200 p-3 rounded-xl hover:shadow-md hover:border-blue-200 transition-all"
            >

              <div className="flex justify-between items-center gap-3 w-full min-w-0">

                <p className={`flex-1 min-w-0 break-words text-base md:text-lg font-medium ${
                  item.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}>
                  {item.text}
                </p>

                <div className="flex items-center gap-2 shrink-0">

                  <button
                    title="Complete Task"
                    className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 hover:scale-110 transition"
                    onClick={() => handleCompleted(item.id)}
                  >
                    <FaCheckCircle size={19} />
                  </button>

                  <button
                    title="Edit Task"
                    className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 hover:scale-110 transition"
                    onClick={() => handleEdit(item.id)}
                  >
                    <FaEdit size={19} />
                  </button>

                  <button
                    title="Delete Task"
                    className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 hover:scale-110 transition"
                    onClick={() => handleDelete(item.id)}
                  >
                    <FaTrash size={19} />
                  </button>

                </div>

              </div>

            </div>
          )
        })}

      </div>

    </div>
  </div>
)

}


export default TodoApp
