import { useState } from "react";
import { useDispatch } from "react-redux";
import TaskSlices from "../slices/TaskSlices";
import TaskList from "./TaskList";

function Task() {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();
  const { Add } = TaskSlices.actions;
  function changeHandle(e) {
    setTask(e.target.value);
  }

  function submitHandle(){
    dispatch(Add(task));
    setTask(""); 
  }
  return (
    <div>
      <h1 className="text-lg font-bold text-sky-600">Task Management</h1>
      <hr className="my-4 border-2 border-sky-500" />

      <div className="flex flex-row p-2 border border-sky-500">
        <input
          type="text"
          name="task"
          value={task}
          onChange={changeHandle}
          className="w-full p-1 mx-1 bg-gray-800 border rounded border-sky-100"
        />

        <button className="px-2 py-2 text-xs font-bold border rounded border-sky-500 text-sky-600"
        onClick={submitHandle}>
          Submit
        </button>
      </div>

      <hr className="my-4 border-2 border-sky-500" />
      <TaskList></TaskList>
    </div>
  );
}

export default Task;
