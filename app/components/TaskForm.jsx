import { useState } from "react";

const TaskForm = ({addTask}) => {
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.trim() === "") return;

    addTask({
      text:task,
      description: description,
    });

    setTask("");
    setDescription("")
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex flex-col sm:flex-row gap-4">

        <input type="text" placeholder='Enter a task' value={task} onChange={(e) => setTask(e.target.value)} className="flex-1 border rounded-xl p-4 outline-none text-black placeholder-gray-400"/>
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl ">Add Task</button>

      </div>

        <textarea placeholder="Enter description (optional)" value={description} onChange={(e) => setDescription (e.target.value)} className="w-full h-35 border-gray-300 rounded-xl px-4 py-2 mt-2 text-black placeholder-gray-400 resize-none"></textarea>
      
    </form>
  );
};

export default TaskForm;
