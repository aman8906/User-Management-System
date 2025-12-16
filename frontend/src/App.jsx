import UserForm from "./component/UserForm";
import UserList from "./component/UserList";

export default function App() {
  return (
    <div className="container">
      <div className="card">
        <h2>User Management System</h2>
        <UserForm />
        <UserList />
      </div>
    </div>
  );
}
