import { useState, useEffect } from "react";

export default function App() {
  const [jobs, setJobs] = useState([]);

  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState("Applied");

  // Load data
  useEffect (() => {
    const data = localStorage.getItem("jobs");
    if (data) {
      setJobs(JSON.parse(data));
    }
  }, []);

  // Save data
  useEffect (() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  // Add Job
  const addJob = () => {
    if (!company || !position) return;

    const newJob = {
      id: Date.now(),
      company,
      position,
      status,
    };

    setJobs([newJob, ...jobs]);

    setCompany("");
    setPosition("");
    setStatus("Applied");
  };

  // Delete Job
  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  // Stats
  const total = jobs.length;
  const applied = jobs.filter((j) => j.status === "Applied").length;
  const interview = jobs.filter((j) => j.status === "Interview").length;
  const offer = jobs.filter((j) => j.status === "Offer").length; 
  const rejected = jobs.filter((j) => j.status === "Rejected").length;
  
  const getColor = (status) => {
    switch (status) {
      case "Applied":
        return "#3b82f6";
      case "Interview":
        return "#f59e0b";
      case "Offer":
        return "#22c55e";
      case "Rejected":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Job Tracker Dashboard</h1>
        <div style={styles.statsGrid}>
          <Stat label="Total Jobs" value={total}/>
          <Stat label="Applied" value={applied}/>
          <Stat label="Interview" value={interview}/>
          <Stat label="Offers" value={offer}/>
          <Stat label="Rejected" value={rejected}/>
        </div>
        {/* FORM */}
        <div style={styles.form}>
          <input 
            placeholder="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            style={styles.input}
          />

          <input
            placeholder="Position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            style={styles.input}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={styles.input}
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>

          <button onClick={addJob} style={styles.button}>
            Add Job
          </button>
        </div>
        {/* JOB LIST */}
        <div style={styles.list}>
          {jobs.length === 0 && <p style={{ color:"#888" }}>No jobs added yet.</p>}
          {jobs.map((job) => (
            <div key={job.id} style={styles.card}>
              <div>
                <h3 style={{ margin: 0}}>{job.company}</h3>
                <p style={{ margin: "5px 0"}}>{job.position}</p>

                <span
                  style={{ 
                    ...styles.badge,
                    background: getColor(job.status),
                   }}
                >
                  {job.status}
                </span>
              </div>
              <button onClick={() => deleteJob(job.id)} style={styles.deleteBtn}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>  
    </div>
  );
}

// Component
function Stat({ label, value}) {
  return (
    <div style={styles.statBox}>
      <h2 style={{ margin: 0}}>{value}</h2>
      <p style={{ margin: 0, color: "#666"}}>{label}</p>
    </div>
  );
}

const styles = {
  page: {
    background: "#0f172a",
    minHeight: "100vh",
    padding: 20,
    color: "white",
    fontFamily: "Arial",
  },
  container: {
    maxWidth: 900,
    margin: "0 auto",
  },
  title: {
    color: "white",
    marginBottom: 20,
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: 10,
    marginBottom: 20,
  },
  statBox: {
    background: "#1e293b",
    padding: 15,
    borderRadius: 10,
    textAlgin: "center",
  },
  form: {
    display: "flex",
    gap: 10,
    marginBottom: 20,
  },
  input: {
    padding: 10,
    flex: 1,
    borderRadius: 6,
    border: "none",
  },
  button: {
    padding: "10px 15px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  card: {
    background: "#1e293b",
    padding: 15,
    borderRadius: 10,
    display : "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  badge: {
    padding: "4px 8px",
    borderRadius: 6,
    fontSize: 12,
    color: "white",
  },
  deleteBtn: {
    background: "#ef4444",
    border: "none",
    color: "white",
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer",
  },
};