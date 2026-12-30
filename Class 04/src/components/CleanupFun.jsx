import React, { useEffect, useState } from 'react'



const CleanupFun = () => {
    const [show, setShow] = useState(true);

 const Timer = () =>{
       useEffect(()=>{
        const timer = setInterval(() => {
            console.log("Hello React")
        }, 1000);

        return () =>{
            clearInterval(timer)
            console.log("Cleanup Functions Executed: ")
        }

       
    },[])

    return <h1>Timer Running.......</h1>
 }
  return (
    <div>
      <button onClick={() => setShow(!show)} className='bg-blue-700'> toggle</button>

      {show && <Timer />}
    </div>
  )
}

export default CleanupFun;
