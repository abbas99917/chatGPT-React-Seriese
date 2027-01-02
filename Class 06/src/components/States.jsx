import React from 'react'

const States = ({ title, count }) => {
  return (
    <div className='flex flex-col items-center gap-2 justify-center rounded-lg shadow-lg p-4 bg-blue-50'>
        <h1 className='text-3xl font-bold text-blue-700'>
          {count}
        </h1>

        <p className='text-gray-700 font-extrabold'>
          {title}
        </p>
    </div>
  )
}

export default States
