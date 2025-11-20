import { useDispatch, useSelector } from "react-redux";
import TaskSlices from "../slices/TaskSlices";

function TaskList() {
  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();
  const { Remove } = TaskSlices.actions;

  return (
    <div className="">
      {tasks.map((task, index) => (
        <div className="flex flex-row items-center justify-between p-2 my-3 border border-blue-500 rounded" key={index}>
          <h2 className="px-2 text-lg font-bold text-sky-700">{task.task}</h2>
          <button className="px-2 py-1 text-xs border border-red-500 rounded" onClick={()=> dispatch(Remove(task.id))}>Remove</button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
