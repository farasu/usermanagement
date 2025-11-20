import { useState } from "react";
import { useDispatch } from "react-redux";
import UserSlices from "../slices/UserSlices";
import Users from "./Users";

function User() {
  const [user, setUser] = useState("");
  const dispatch = useDispatch();
  const { add } = UserSlices.actions;

  function handleChange(e) {
    setUser(e.target.value);
  }

  return (
    <div>
        <h1 className="text-lg font-bold text-sky-600">User Management</h1>
      <hr className="my-4 border-2 border-sky-500" />

      <div className="flex flex-row p-2 border border-sky-500">
        <input
          type="text"
          value={user}
          onChange={handleChange}
          name="user"
          className="w-full p-1 mx-1 bg-gray-800 border rounded border-sky-100"
        />

        <button
        className="px-2 py-2 text-xs font-bold border rounded border-sky-500 text-sky-600"
          onClick={() => {
            dispatch(add(user));
            setUser("");
          }}
        >
          Submit
        </button>
      </div>

      <hr className="my-4 border-2 border-sky-500" />
      <Users></Users>

    </div>
  );
}

export default User;
