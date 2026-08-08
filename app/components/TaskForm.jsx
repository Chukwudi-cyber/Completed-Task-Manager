import { useState } from "react";


const TaskForm = ({addTask}) => {
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low")
  const [dueDate, setDueDate] = useState("")
  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.trim() === "") return;

    addTask({
      text:task,
      description: description,
      priority,
      dueDate:dueDate,
    });

    setTask("");
    setDescription("")
    setDueDate("");
    setPriority("Low");
  };
  return (
    <form onSubmit={handleSubmit} className="w-full max-w-full min-w-0 overflow-hidden bg-white border border-gray-100 rounded-2xl p-5 md:p-6 shadow-sm mb-8">
      <h2 className="text-xl font-bold text-gray-800 mb-5">Add new task</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">

        <input type="text" placeholder='What needs to be done?' value={task} onChange={(e) => setTask(e.target.value)} className="w-full min-w-0 border border-gray-200 text-black bg-gray-50 rounded-xl px-4 py-3 outline-none placeholder-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"/>
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full min-w-0 min-w-full appearance-none border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"></input>
        
           
        
      

        <textarea placeholder="Add an optional description..." value={description} onChange={(e) => setDescription (e.target.value)} className="w-full md:col-span-2 h-24 border border-gray-200 text-black bg-gray-50 rounded-xl px-4 py-3 outline-none resize-none placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"></textarea>
        <div className="md:col-span-2 w-full min-w-0 flex flex-col sm:flex-row gap-4">
        <button type="submit" className="w-full sm:flex-1 min-w-0 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3 rounded-xl transition"> Add Task</button>
        <select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-full sm:flex-1 min-w-0 border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>

        </select>
          </div>
        </div>
    </form>
  );
};

export default TaskForm;
