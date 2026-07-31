import React from 'react'
import { Check } from 'lucide-react';

const TaskItem = ({ task, index, deletetask, completeTask }) => {
  return (
    <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center border-l-4 border-blue-600 rounded-xl p-5 mb-4 bg-white shadow-sm gap-4'>

      <div className='flex items-center gap-4'>

        <div className='w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl'><Check className='text-blue-600 w-7 h-7'/></div>

        <div>

        <h2 className={task.completed ? "text-xl font-bold text-black line-through text-gray-500 placeholder-gray-400 font-semibold: " : " text-xl font-bold text-black"}>{task.text}</h2>
        {task.description &&(
          <p className='text-gray-500'>{task.description}</p>
        )}
      </div>

    </div>
        
        <div className='flex gap-2 flex-wrap'>
            <button onClick={() => completeTask(index)} className='bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded mr-2'>Complete</button>
            <button onClick={() => deletetask(index)} className='bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded'>Delete</button>
        </div>
      
    </div>
  )
}

export default TaskItem;
