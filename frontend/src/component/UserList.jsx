import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import EditUser from "./EditUser";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  const loadUsers = async () => {
    const res = await fetch("http://localhost:5000/users");
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const del = async (id) => {
    await fetch(`http://localhost:5000/users/${id}`, {
      method: "DELETE",
    });
    toast.success("User Deleted");
    loadUsers();
  };

  return (
    <>
      {users.map(u => (
        <div className="user" key={u._id}>
          <div>
            <b>{u.name}</b>
            <p>{u.email}</p>
            <small>Age: {u.age}</small>
          </div>

          <div className="actions">
            <button onClick={() => setEditUser(u)}>Edit</button>
            <button onClick={() => del(u._id)}>Delete</button>
          </div>
        </div>
      ))}

      {editUser && (
        <EditUser
          user={editUser}
          close={() => setEditUser(null)}
          refresh={loadUsers}
        />
      )}
    </>
  );
}
