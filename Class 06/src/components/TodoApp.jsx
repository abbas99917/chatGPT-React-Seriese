
import Header from './Header'
import TodoInput from "./TodoInput"
import Element from "./Element"
import States from "./States"
import { useState } from 'react'


const TodoApp = () => {

    const [input,setInput] = useState("")
    const [tasks,setTask] = useState([])
    const [edit,setEdit] = useState(null)
   

    const handleTask = ()=>{
        if(input.trim() === ""){
            return
        }

        if(edit === null){
            let newTask = {
                id: Date.now(),
                text: input,
                completed: false
            }
            setTask([...tasks,newTask])
        }else{
             let existingTASK = tasks.map((item)=>{
                   if(item.id === edit){
                    return{
                        ...item,
                        text: input
                    }
                    
                   }
                   return item
                    
                })
                setTask(existingTASK)
                setEdit(null)
        }

        setInput("")

    }

    // delete task
    const handleDelete = (id)=>{

        const deletedTASK = tasks.filter((item)=>{
            return item.id  !== id
        })
        setTask(deletedTASK)
    }


    //handle edit
   const handleEdit = (id) => {
    const findTask = tasks.find((item)=> item.id === id)
    setInput(findTask.text)
    setEdit(id)
}

const handleComplete = (id) => {

    const updatedTasks = tasks.map((item) => {
        if (item.id === id) {
            return {
                ...item,
                completed: !item.completed
            }
        }

        return item
    })

    setTask(updatedTasks)
}

// all count 
const allCount = tasks.length

const pendingCount = tasks.filter(
    (item) => !item.completed
).length

const completedCount = tasks.filter(
    (item) => item.completed
).length


  return (
  <div className='w-full h-screen flex justify-center '>
      <div className='flex flex-col w-120 shadow-xl bg-white p-2 rounded-sm'>
      < Header  />
      <TodoInput input={input} setInput={setInput} handleTask={handleTask} edit={edit} />
      <Element tasks={tasks} handleDelete={handleDelete} handleEdit={handleEdit} handleComplete={handleComplete} />
     <div className='flex gap-2 justify-around '>

        <States title="All" count={allCount} />

        <States title="Pending" count={pendingCount} />

        <States title="Completed" count={completedCount} />

     </div>
    </div>
  </div>
  )
}

export default TodoApp;
