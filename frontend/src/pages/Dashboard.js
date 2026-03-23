import { useState, useEffect } from "react";
import ComplaintForm from "../components/ComplaintForm";

function Dashboard() {
  const [showModal, setShowModal] = useState(false);
  const [complaints, setComplaints] = useState([]);

  // ✅ Safe user parsing
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  // ✅ Fetch complaints
  const fetchComplaints = () => {
    if (!user) return;

    fetch(`http://localhost:5000/complaints/${user.id}`)
      .then((res) => res.json())
      .then((data) => setComplaints(data))
      .catch((err) => console.log("Error:", err));
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  // ✅ If no user → stop render
  if (!user) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Please login first
      </h2>
    );
  }

  return (
    <div className="dashboard">
      
      {/* HEADER */}
      <div className="header">
        <h2>Dashboard</h2>
        <button onClick={() => setShowModal(true)}>
          + New Complaint
        </button>
      </div>

      {/* STATS */}
      <div className="stats">
        <div className="stat-card">
          <h4>Total</h4>
          <h2>{complaints.length}</h2>
        </div>

        <div className="stat-card">
          <h4>Pending</h4>
          <h2>
            {complaints.filter((c) => c.status === "Pending").length}
          </h2>
        </div>

        <div className="stat-card">
          <h4>In Progress</h4>
          <h2>
            {complaints.filter((c) => c.status === "In Progress").length}
          </h2>
        </div>

        <div className="stat-card">
          <h4>Resolved</h4>
          <h2>
            {complaints.filter((c) => c.status === "Resolved").length}
          </h2>
        </div>
      </div>

      {/* RECENT COMPLAINTS */}
      <div className="recent">
        <h3>Recent Complaints</h3>

        {complaints.length === 0 ? (
          <p>No complaints yet. Submit your first one!</p>
        ) : (
          complaints
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map((c) => (
              <div key={c._id} className="card">

                {/* TOP: TITLE + STATUS */}
                <div className="card-header">
                  <h4>{c.title}</h4>

                  <span
                    className={`status ${
                      c.status === "Pending"
                        ? "pending"
                        : c.status === "Resolved"
                        ? "resolved"
                        : "progress"
                    }`}
                  >
                    {c.status}
                  </span>
                </div>

                {/* DESCRIPTION */}
                <p className="desc">{c.description}</p>

                {/* FOOTER */}
                <div className="card-footer">
                  <span>📅 {c.date}</span>

                  {c.file && (
                    <a
                      href={`http://localhost:5000/uploads/${c.file}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      📎 View Attachment
                    </a>
                  )}
                </div>

              </div>
            ))
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">

            <span
              className="close"
              onClick={() => setShowModal(false)}
            >
              ×
            </span>

            <ComplaintForm
              userId={user.id}
              close={() => setShowModal(false)}
              refresh={fetchComplaints}
            />

          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;