import { useState, useEffect } from "react";

function ComplaintList() {
  const [data, setData] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchData = () => {
    fetch("http://localhost:5000/complaints")
      .then(res => res.json())
      .then(data => {
        console.log("DATA:", data); // DEBUG
        setData(data);
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addComplaint = async () => {
    if (!title || !description) {
      alert("Fill all fields");
      return;
    }

    await fetch("http://localhost:5000/complaints", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ title, description }),
    });

    setTitle("");
    setDescription("");
    fetchData(); // refresh
  };

  return (
    <div>
      <h3>New Complaint</h3>

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <button onClick={addComplaint}>Submit</button>

      <h3>Complaints</h3>

      {data.length === 0 ? (
        <p>No complaints yet</p>
      ) : (
        data.map(c => (
          <div key={c._id}>
            <b>{c.title}</b>
            <p>{c.description}</p>
            <p>Status: {c.status}</p>
            <p>{c.date}</p>
            {c.file && (
  <a href={`http://localhost:5000/uploads/${c.file}`} target="_blank">
    View Attachment
  </a>
)}
          </div>
        ))
      )}
    </div>
  );
}

export default ComplaintList;