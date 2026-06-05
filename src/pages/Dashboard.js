import { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // GET TASKS
  const getTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ADD TASK
  const addTask = async () => {
    if (!title) return;

    try {
      await API.post("/tasks", {
        title,
        description,
        status: "pending",
      });

      setTitle("");
      setDescription("");
      getTasks();
    } catch (err) {
      console.log(err);
    }
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      getTasks();
    } catch (err) {
      console.log(err);
    }
  };

  // TOGGLE STATUS
  const toggleStatus = async (task) => {
    try {
      const newStatus =
        task.status === "pending" ? "completed" : "pending";

      await API.put(`/tasks/${task._id}`, {
        ...task,
        status: newStatus,
      });

      getTasks();
    } catch (err) {
      console.log(err);
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div className="container">
      <h1>Task Dashboard</h1>

      <button className="logout" onClick={logout}>
        Logout
      </button>

      <hr />

      <input
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <hr />

      {/* TASK LIST */}
      {tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        tasks.map((task) => (
          <div key={task._id} className="task-card">
            <h3>{task.title}</h3>
            <p>{task.description}</p>

            <p>
              Status:{" "}
              <b
                style={{
                  color:
                    task.status === "completed" ? "green" : "orange",
                }}
              >
                {task.status}
              </b>
            </p>

            <button onClick={() => toggleStatus(task)}>
              Mark as{" "}
              {task.status === "pending"
                ? "Completed"
                : "Pending"}
            </button>

            <button onClick={() => deleteTask(task._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;