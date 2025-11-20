import { useDispatch, useSelector } from "react-redux";
import UserSlices from "../slices/UserSlices";

function Users() {
  const list = useSelector((state) => state.users);
  const dispatch = useDispatch();
  const { remove } = UserSlices.actions;
 
  return (
    <div className="my-5">
      {list.map((user, index) => (
        <div key={index} className="border border-blue-500 flex flex-row justify-between items-center rounded p-2 my-3">
          <h2 className="px-2 text-lg text-sky-700 font-bold">{user.name}</h2>
          <button className="text-xs border border-red-500 rounded px-2 py-1" onClick={()=> {dispatch(remove(user.id))}}>Remove</button>
        </div>
      ))}
    </div>
  );
}

export default Users;
