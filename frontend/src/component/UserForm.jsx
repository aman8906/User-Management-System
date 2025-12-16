import { useState } from "react";
import { toast } from "react-toastify";

export default function UserForm() {
  const [form, setForm] = useState({ name: "", email: "", age: "" });

  const submit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.age) {
      toast.error("All fields required");
      return;
    }

    await fetch("http://localhost:5000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    toast.success("User Added");
    setForm({ name: "", email: "", age: "" });
    window.location.reload();
  };

  return (
    <form className="form" onSubmit={submit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="number"
        placeholder="Age"
        value={form.age}
        onChange={e => setForm({ ...form, age: e.target.value })}
      />
      <button>Add User</button>
    </form>
  );
}
