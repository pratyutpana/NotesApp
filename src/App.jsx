import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ title, details });

    setTask(copyTask);

    setTitle("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  return (
    <div className="container">
      <form onSubmit={submitHandler} className="form">
        <h1>Add Notes</h1>

        <input
          type="text"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write Details Here"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        ></textarea>

        <button>Add Note</button>
      </form>

      <div className="right">
        <h1>Recent Notes</h1>

        <div className="notes">
          {task.map((elem, idx) => (
            <div className="note" key={idx}>
              <div>
                <h3>{elem.title}</h3>
                <p>{elem.details}</p>
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteNote(idx)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;