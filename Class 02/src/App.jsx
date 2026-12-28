
import {useState} from "react"
import UseStateWithArray from "./components/UseStateWithArray"

const App = () => {

  const [user,setUser] = useState({
    name: "abbas",
    age: 23,
    course: "AI"
  })


  return (
    <div>
      {/* <div className="bg-white shadow-xl rounded-sm w-50 p-4">
        <p>{user.name}</p>
        <p>{user.age}</p>
        <p>{user.course}</p>
          <button className="bg-blue-800 rounded-full py-2 px-2 text-white" onClick={()=>setUser({...user,name: "ali"})}>ChangeName</button>
          <button className="bg-blue-800 rounded-full py-2 px-2 text-white" onClick={()=> setUser({...user, age: 24})}>ChangeAge</button>
      </div> */}
      <UseStateWithArray />
    </div>
  )
}

export default App;
