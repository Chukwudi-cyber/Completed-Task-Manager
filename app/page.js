'use client'

import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function Home() {
    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [notification, setNotification] = useState("")
    const [sortBy, setSortBy] = useState("newest");

useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
    }
}, []);

useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));

}, [tasks]);


    const completeTask = (indexToComplete) => {
    const updatedTasks = [...tasks];

    updatedTasks[indexToComplete].completed = !updatedTasks[indexToComplete].completed;

    setTasks(updatedTasks);

    if (updatedTasks[indexToComplete]. completed) {
        setNotification("Task completed!");
    } else {
        setNotification("Task marked as pending.");
    }
    setTimeout(() => {
        setNotification("");
    }, 3000);
  };

    const addTask = (newTask) => {
  setTasks([
    ...tasks,
    {
      text: newTask.text,
      description: newTask.description,
      completed: false,
      createdAt: new Date().toLocaleDateString(),
      priority: newTask.priority,
      dueDate: newTask.dueDate, 
    },
  ]);

  setNotification("Task added successfully!");
  setTimeout(() => {
    setNotification("");
  }, 3000);
};
    const deletetask = (indexToDelete) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this task?");

        if(!confirmDelete) return;

        setTasks(tasks.filter((task, index) => index !== indexToDelete
    ));
    setNotification("Task deleted.");

    setTimeout(() => {
        setNotification("");
    }, 3000);
    };

    const totalTasks = tasks.length;

    const completeTasks = tasks.filter(task => task.completed).length;

    const pendingTasks = totalTasks - completeTasks;
    const progress = totalTasks === 0 ? 0 : Math.round((completeTasks / totalTasks) * 100);

    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.text.toLowerCase().includes(search.toLowerCase());
        

        if (filter === "completed") {
            return matchesSearch && task.completed;
        }

        if (filter === "pending") {
            return matchesSearch && !task.completed;
        }

        return matchesSearch;
    })

    const sortedTasks = [...filteredTasks].sort((a, b) => {
        if (sortBy === "priority") {
            const priorityOrder = {
                High: 1,
                Medium: 2,
                Low: 3,
            };

            return priorityOrder[a.priority] - priorityOrder[b.priority];
        }

        if (sortBy === "dueDate") {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;

            return new Date(a.dueDate) - new Date(b.dueDate);
        }

        return 0;

    })
    return (
        <div className="min-h-screen max-w-full overflow-hidden bg-blue-50 py-8 px-2 sm:px-4">
            <div className="w-full max-w-4xl mx-auto bg-white p-4 sm:p-6 md:p-8 rounded-3xl shadow-sm overflow-hidden ">
            <p className="text-sm font-semibold tracking-widest text-blue-600 uppercase">Task Manager</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-1 break-words">Your day, organised.</h1>
            <p className="text-gray-500 mt-2">You have {totalTasks} task {totalTasks !== 1 ? "s" : ""} {""}({completeTasks} completed)</p>
            {notification && (
                <div className="mb-5 bg-blue-100 text-blue-700 px-4 py-3 rounded-xl text-center font-semibold">{notification}</div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 rounded-xl p-4 shadow">
                    <p className="text-gray-500 text-sm">Total</p>
                    <h2 className="text-3xl font-bold">{totalTasks}</h2>
                </div>

                <div className="bg-green-50 rounded-xl p-4 shadow">
                    <p className="text-gray-500 text-sm">Completed</p>
                    <h2 className="text-3xl font-bold text-green-600">{completeTasks}</h2>
                </div>

                <div className="bg-yellow-50 rounded-xl p-4 shadow">
                    <p className="text-gray-500 text-sm">Pending</p>
                    <h2 className="text-3xl font-bold text-yellow-600">{pendingTasks}</h2>
                </div>

                <div className="bg-purple-50 rounded-xl p-4 shadow">
                    <p className="text-gray-500 text-sm">Progress</p>
                    <h2 className="text-3xl font-bold text-purple-600">{progress}%</h2>
                </div>

            </div>

                <div className="bg-white border border-gray-100 rounded-2xl p-4 mb-8 shadow-sm">
                    <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-medium text-gray-600">Completion</p>
                        <p className="text-sm font-semibold text-gray-700">{progress}%</p>
                    </div>
                    <div className="w-full bg-blue-200 rounded-full h-3 mb-8">
                        <div className="bg-blue-600 h-3 rounded-full transition-all duration-500" style={{width: `${progress}%`}}></div>
                    </div> 
                </div>
            

            <TaskForm addTask={addTask}/>

            <input type="text" placeholder="Search tasks..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full min-w-0 max-w-full border border-gray-300 rounded-xl px-4 py-3 mt-8 mb-5 outline-none text-gray-900 text-base placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"></input>

            <div className="flex flex-wrap items-center gap-3 mb-5">
                <button onClick={() => setFilter("all")}className={`px-4 py-2 rounded-lg ${filter === "all" ? "bg-blue-600 text-white" : "bg-gray-200 text-black"}`}>All</button>
                <button onClick={() => setFilter("pending")} className={`px-4 py-2 rounded-lg ${filter === "pending" ? "bg-yellow-500 text-white" : "bg-gray-200 text-black"}`}>Pending</button>
                <button onClick={() => setFilter("completed")} className={`px-4 py-2 rounded-lg ${filter === "completed" ? "bg-green-600 text-white" : "bg-gray-200 text-black"}`}> Completed</button>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full sm:w-auto border rounded-lg px-4 py-2 text-black">
                     <option value="newest">Newest</option>
                     <option value="priority">Priority</option>
                     <option value="dueDate">Due Date</option>
                </select>
            </div>
            <TaskList 
            tasks={sortedTasks}
            deletetask={deletetask}
            completeTask={completeTask}/> 
            </div>
            
        </div>
    );
}
