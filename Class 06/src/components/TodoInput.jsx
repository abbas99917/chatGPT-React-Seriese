import React from 'react'

const TodoInput = ({input,setInput,handleTask,edit}) => {
  return (
    <div className='flex gap-3 flex-wrap w-full  shadow-lg rounded-sm'>
      
      <input
      value={input}
      onKeyDown={(e) =>{
        if(e.key === "Enter"){
            handleTask()
        }
      }}
      onChange={(e)=> setInput(e.target.value)}

        className='border border-1 w-full px-2 py-2 '
       type="text" placeholder='Enter Task...' />
       <button 
       onClick={handleTask}
       className={`bg-blue-700 w-full cursor-pointer text-white rounded-sm px-3 py-1`}>
        {edit === null ? "ADD" : "UPDATE"}
        </button>
    </div>
  )
}

export default TodoInput;
