import { useState } from "react";

function ComplaintForm({ userId, close, refresh }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [file, setFile] = useState(null);

  const submit = async () => {
    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("userId", userId);
    if (file) formData.append("file", file);

    await fetch("http://localhost:5000/complaints", {
      method: "POST",
      body: formData,
    });

    refresh();   // reload complaints
    close();     // close modal
  };

  return (
    <div>
      <h3>New Complaint</h3>

      <input
        placeholder="Title"
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        onChange={e => setDescription(e.target.value)}
      />

      <select onChange={e => setCategory(e.target.value)}>
        <option value="">Select Category</option>
        <option>Class Room</option>
        <option>Hostel</option>
        <option>Library</option>
        <option>Lab</option>
        <option>Food</option>
        <option>Other</option>
      </select>

      <input type="file" onChange={e => setFile(e.target.files[0])} />

      <button onClick={submit}>Submit</button>
    </div>
  );
}

export default ComplaintForm;