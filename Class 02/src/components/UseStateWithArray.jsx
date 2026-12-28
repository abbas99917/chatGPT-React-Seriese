import React, { useState,useEffect } from 'react'
import { FaTrash, FaEdit, FaCheckCircle } from "react-icons/fa";

const UseStateWithArray = () => {
const [task, setTask] = useState(()=>{
    const saveTask = localStorage.getItem("todoTask");
    return saveTask ? JSON.parse(saveTask) : []
});
const [input, setInput] = useState("");

// edit state
const [editId, setEditId] = useState(null);
const [filterStatus, setFilterStatus] = useState("all");



// ADD / UPDATE TASK HANDLER
const handleTask = () => {
    if (input.trim() === "") return;

    if (editId === null) {
        // Add New Task
        const newTask = {
            id: Date.now(),
            text: input,
            completed: false,
           
        };

        setTask([...task, newTask]);

    } else {
        // Update Existing Task
        const updatedTask = task.map((item) => {
            if (item.id === editId) {
                return {
                    ...item,
                    text: input
                };
            }

            return item;
        });

        setTask(updatedTask);
    }

    // Reset Input and Edit State
    setInput("");
    setEditId(null);
};

// delete task

const handleDelete =(id)=>{
const updatedTask = task.filter((item)=>{
    return item.id  !== id;
})
setTask(updatedTask)
}

// complete checked
const handleComplete = (id)=>{
let updatedTask = task.map((item)=>{
   if( item.id === id){
   return{
    ...item,
    completed: !item.completed
}

   }
   return item
})
setTask(updatedTask)
}

// complete task count

const completedTasks = task.filter((item) => {
    return item.completed === true;
});

//pending task counnt

const pendingTask = task.filter((item)=>{
    return item.completed === false;
})

// handle edit button

const handleEdit = (selectedTask) =>{
    let findTask = task.find((item)=>{
        return item.id === selectedTask
    })
    setInput(findTask.text)
    setEditId(selectedTask)
}

// filter
const filteredTasks = task.filter((item) => {

    if (filterStatus === "all") {
        return true;
    }

    if (filterStatus === "completed") {
        return item.completed;
    }

    if (filterStatus === "pending") {
        return !item.completed;
    }

});

// localStorage
useEffect(()=>{
    localStorage.setItem("todoTask",JSON.stringify(task))
},[task])


return (
    <div className="min-h-screen bg-gradient-to-br flex justify-center items-center p-5">

        <div className="w-full max-w-3xl bg-white shadow-2xl rounded-3xl p-7 md:p-10">

            {/* HEADER */}
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                    My Todo List
                </h1>
                <p className="text-gray-500 mt-2">
                    Organize your day and get things done.
                </p>
            </div>

            {/* INPUT SECTION */}
            <div className="flex flex-col sm:flex-row gap-3 mb-7">

                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="What do you need to do?"
                    className="flex-1 min-w-0 border border-gray-200 bg-gray-50 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                />

                <button
                    onClick={handleTask}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-4 rounded-xl font-semibold transition duration-300 shadow-md shadow-blue-200"
                >
                    {editId === null ? "+ Add Task" : "Update Task"}
                </button>

            </div>

            {/* FILTER BUTTONS */}
            <div className="flex flex-wrap gap-3 mb-6">

                <button
                    onClick={() => setFilterStatus("all")}
                    className={`px-5 py-2.5 rounded-xl font-medium transition ${
                        filterStatus === "all"
                        ? "bg-blue-600 text-white shadow-md"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                >
                    All Tasks
                </button>

                <button
                    onClick={() => setFilterStatus("completed")}
                    className={`px-5 py-2.5 rounded-xl font-medium transition ${
                        filterStatus === "completed"
                        ? "bg-green-600 text-white shadow-md"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                >
                    Completed
                </button>

                <button
                    onClick={() => setFilterStatus("pending")}
                    className={`px-5 py-2.5 rounded-xl font-medium transition ${
                        filterStatus === "pending"
                        ? "bg-orange-500 text-white shadow-md"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                >
                    Pending
                </button>

            </div>

            {/* TASK LIST */}
            <div className="flex flex-col gap-3 min-h-40">

                {filteredTasks.length === 0 ? (
                    <div className="flex flex-col justify-center items-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                        <p className="text-gray-400 text-lg font-medium">
                            No tasks found!
                        </p>
                        <p className="text-gray-400 text-sm mt-1">
                            Add a task to get started.
                        </p>
                    </div>
                ) : (

                    filteredTasks.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center justify-between gap-4 bg-gray-50 border border-gray-200 rounded-xl p-4 hover:border-blue-200 hover:bg-blue-50/40 transition duration-300"
                        >

                            {/* TASK TEXT */}
                            <p className={`flex-1 min-w-0 break-words text-base font-medium ${
                                item.completed
                                ? "line-through text-gray-400"
                                : "text-gray-700"
                            }`}>
                                {item.text}
                            </p>

                            {/* ACTION BUTTONS */}
                            <div className="flex items-center gap-2 shrink-0">

                                <button
                                    title="Complete Task"
                                    className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition"
                                    onClick={() => handleComplete(item.id)}
                                >
                                    <FaCheckCircle size={19} />
                                </button>

                                <button
                                    title="Edit Task"
                                    className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition"
                                    onClick={() => handleEdit(item.id)}
                                >
                                    <FaEdit size={19} />
                                </button>

                                <button
                                    title="Delete Task"
                                    className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
                                    onClick={() => handleDelete(item.id)}
                                >
                                    <FaTrash size={19} />
                                </button>

                            </div>

                        </div>
                    ))

                )}

            </div>

            {/* TASK STATISTICS */}
            <div className="grid grid-cols-3 gap-3 mt-8">

                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 text-center">
                    <h2 className="text-2xl font-bold text-blue-600">
                        {task.length}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Total Tasks</p>
                </div>

                <div className="bg-green-50 border border-green-100 rounded-2xl p-5 text-center">
                    <h2 className="text-2xl font-bold text-green-600">
                        {completedTasks.length}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Completed</p>
                </div>

                <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5 text-center">
                    <h2 className="text-2xl font-bold text-orange-600">
                        {pendingTask.length}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Pending</p>
                </div>

            </div>

        </div>

    </div>
)
}

export default UseStateWithArray;
