import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddTask({ addTask }) {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("");
  const [due, setDue] = useState("");

  function handleSubmit(e) {

    e.preventDefault();

    addTask({
      title,
      description,
      priority,
      category,
      due
    });

    navigate("/tasks");
  }

  return (
    <div className="page">

      <h1>Add Task</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Task Header"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        <br />

        <input
          type="text"
          placeholder="Task Description"
          value={description}
          onChange={e =>
            setDescription(e.target.value)
          }
          required
        />

        <br />

        <select
          value={priority}
          onChange={e =>
            setPriority(e.target.value)
          }
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <br />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={e =>
            setCategory(e.target.value)
          }
          required
        />

        <br />

        <input
          type="date"
          value={due}
          onChange={e =>
            setDue(e.target.value)
          }
          required
        />

        <br />

        <button type="submit">
          Add Task
        </button>

      </form>

    </div>
  );
}

export default AddTask;