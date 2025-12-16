import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function EditUser({ user, close, refresh }) {
  const [form, setForm] = useState({ name: "", email: "", age: "" });

  useEffect(() => {
    if (user) {
      setForm(user);
    }
  }, [user]);

  if (!user) return null;

  const update = async (e) => {
    e.preventDefault();

    await fetch(`http://localhost:5000/users/${user._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    toast.success("User Updated");
    refresh();
    close();
  };

  return (
    <div className="modal-bg">
      <form className="modal" onSubmit={update}>
        <h3>Edit User</h3>

        <input value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} />

        <input value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} />

        <input type="number" value={form.age}
          onChange={e => setForm({ ...form, age: e.target.value })} />

        <button>Update</button>
        <button type="button" className="cancel" onClick={close}>
          Cancel
        </button>
      </form>
    </div>
  );
}
