
// useeffect in react
import React from 'react'
import { useState,useEffect } from 'react'

const App = () => {

  const [count,setCount]= useState(0)



  const handlIncrease = ()=>{
    setCount(count + 1)
    document.title = `Count ${count}`
  }

  useEffect(()=>{
      console.log("count UPDATED")
  },[setCount])

  const handleDecrease = ()=>{
    if(count > 0){
      setCount(count - 1)
      document.title = `count ${count}`
    }

  }
  return (
    <div className='flex justify-center w-50 p-4 bg-yellow-200 items-center flex-col text-center'>
   <p>{count}</p>
  <div className='flex gap-2'>
     <button onClick={handlIncrease} className='bg-blue-700 text-3xl text-white p-1'>+</button>
   <button className='bg-red-600 text-white p-1 text-3xl' onClick={handleDecrease}>-</button>
  </div>
    </div>

   
  )
}

export default App
