'use client'

import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function Home() {
    const [tasks, setTasks] = useState([]);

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
  };

    const addTask = (newTask) => {
  setTasks([
    ...tasks,
    {
      text: newTask.text,
      description: newTask.description,
      completed: false,
    },
  ]);
};
    const deletetask = (indexToDelete) => {
        setTasks(tasks.filter((task, index) => index !== indexToDelete
    ));
    };
    return (
        <div className="min-h-screen bg-blue-100 flex justify-center items-center">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl w-[90%] sm:w-[90%] md:w-[600px]">
            <h1 className="text-4xl font-extrabold text-gray-900 text-center mb-8">Task Manager</h1>

            <TaskForm addTask={addTask}/>

            <TaskList tasks={tasks}
            deletetask={deletetask}
            completeTask={completeTask}/> 
            </div>
            
        </div>
    );
}
