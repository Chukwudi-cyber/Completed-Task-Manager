import TaskItem from "./TaskItem";

const TaskList = ({tasks,deletetask,completeTask}) => {
  return (
    <div>
       {tasks.map((task, index) => (
        <TaskItem key={index} task={task} index={index} deletetask={deletetask} completeTask={completeTask}/>


       ))}
      
    </div>
  );
};

export default TaskList;
