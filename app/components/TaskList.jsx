import TaskItem from "./TaskItem";

const TaskList = ({tasks,deletetask,completeTask}) => {
  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden">
         {tasks.length === 0 ? (
          <div className="text-center py-10">
            <div className="text-5xl mb-4">
            📋
            </div>

            <h2 className="text-xl font-bold text-gray-700">No tasks yet</h2>

            <p className="text-gray-500 mt-2">Create your first task to get started.</p>
            </div>
            ) : (
            tasks.map((task, index) => (
      <TaskItem
            key={index}
            task={task}
            index={index}
            deletetask={deletetask}
            completeTask={completeTask} />
    ))
  )}
</div>
      
       
  );
};

export default TaskList;
