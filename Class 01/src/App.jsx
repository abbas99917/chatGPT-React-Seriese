import React, { useState } from 'react'

const App = () => {
  

  const [quantity,setQuantity] = useState(1)

 const price = 200;
 let total  = quantity * price;


 
  return (
    <div className='bg-white shadow-lg p-3 rounded-sm flex flex-col w-90 '>
          <div className='flex justify-between p-2 '>
            <p>price: {price}</p>
            <p>: total: {total}</p>
          <p className='bg-blue-200 rounded-sm  px-2'>Quantity: {quantity}</p>
          </div>
         <div className='flex justify-between'>
           <button className='bg-blue-800 p-1 rounded-sm  text-white cursor-pointer' onClick={()=> setQuantity( quantity + 1)}>Increament</button>
          <button className='bg-blue-800 p-1 rounded-sm  text-white cursor-pointer' onClick={() => {if (quantity > 0) {setQuantity(quantity - 1);
    }
}}>Decreament</button>
<button  className='bg-blue-800 p-1 rounded-sm  text-white cursor-pointer' onClick={()=> setQuantity(1)}>Reset </button>
         </div>
    </div>
  )
}

export default App;