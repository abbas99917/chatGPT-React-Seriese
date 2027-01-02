import React from 'react'
import { RiDeleteBin5Line } from "react-icons/ri";
import { TiInputChecked } from "react-icons/ti";
import { MdEditSquare } from "react-icons/md";
const Element = ({tasks,handleDelete,handleEdit,handleComplete}) => {
  return (
    <div className='flex flex-col gap-3  rounded-full p-3 justify-between'>
      {tasks.map((item)=>{
        return(
          <div key={item.id} className='flex justify-between bg-blue-50 shadow-xl rounded-sm p-3' >
            <p className={`text-[20px] ${item.completed ? "line-through text-gray-700" : ""}`}>
            {item.text}
              </p>
           <div className='flex gap-4'>
             <button
            onClick={() => handleDelete(item.id)}
             className='bg-red-500 text-white rounded-sm shadow-xl hover:bg-red-600  px-3 py-2 cursor-pointer'><RiDeleteBin5Line size={20} /></button>
             <button
             onClick={()=> handleEdit(item.id)}
             className={`bg-blue-500 text-white   rounded-sm shadow-xl hover:bg-blue-600  px-3 py-2 cursor-pointer`}
             ><MdEditSquare  size={20}/></button>
             <button
             onClick={()=> handleComplete(item.id)}
              className='bg-green-500 text-white  rounded-sm shadow-xl hover:bg-green-600  px-3 py-2 cursor-pointer'><TiInputChecked size={20}/></button>
          </div>
           </div>
          
        )
      })}
    </div>
  )
}

export default Element;
