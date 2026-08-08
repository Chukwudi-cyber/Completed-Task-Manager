import React from 'react'
import { Check, Circle } from 'lucide-react';

const TaskItem = ({ task, index, deletetask, completeTask }) => {
  return (
    <div className='w-full min-w-0 max-w-full overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between border-1-4 border-blue-600 rounded-xl p-4 sm:p-5 mb-4 bg-white shadow-sm gap-4'>

      <div className='flex items-center gap-3 sm:gap-4 min-w-0 flex-1'>

        <div className='shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-100 flex items-center justify-center'><Check className='text-blue-600 w-6 h-6 sm:w-7 sm:h-7'/></div>

        <div className='min-w-0 flex-1'>
          <p className={`font-semibold ${task.priority === "High" ? "text-red-600" : task.priority === "Medium" ? "text-yellow-600" : "text-green-600"}`}>{task.priority} Priority</p>

        <h2 className={`text-xl font-bold ${task.completed ? "line-through text-gray-400" : "text-black"}`}>{task.text}</h2>
        {task.description &&(
          <p className='text-gray-500 mt-1 break-words'>{task.description}</p>
        )}

        <p className='text-xs text-gray-400 mt-2'> Created: {task.createdAt}</p>
        <div className='flex items-center gap-2'>
          

        </div>

        <span className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-semibold ${task.completed ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{task.completed ? "completed" : "Pending"}</span>
      </div>

    </div>
        
        <div className='flex flex-col sm:flex-row gap-2 w-full md:w-auto shrink-0'>
            <button onClick={() => completeTask(index)} className={`px-3 py-2 rounded text-white ${task.completed ? "bg-gray-600 hover:bg-gray-700" : "bg-green-600 hover:bg-green-700"}`}>{task.completed ? "Undo" : "Complete"}</button>
            <button onClick={() => deletetask(index)} className='w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded'>Delete</button>
        </div>
      
    </div>
  )
}

export default TaskItem;
