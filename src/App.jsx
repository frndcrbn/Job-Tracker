import { useState, useEffect } from "react";

import JobForm from "./components/JobForm";
import JobCard from "./components/JobCard";
import Stat from "./components/Stat";

export default function App() {
  const [jobs, setJobs] = useState([]);

  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState("Applied");

  // Load jobs
  useEffect(() => {
    const data = localStorage.getItem("jobs");

    if (data) {
      setJobs(JSON.parse(data));
    }
  }, []);

  // Save jobs
  useEffect(() => {
    localStorage.setItem(
      "jobs",
      JSON.stringify(jobs)
    );
  }, [jobs]);

  // Add job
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

  // Delete job
  const deleteJob = (id) => {
    setJobs(
      jobs.filter((job) => job.id !== id)
    );
  };

  // Dashboard stats
  const total = jobs.length;

  const applied = jobs.filter(
    (j) => j.status === "Applied"
  ).length;

  const interview = jobs.filter(
    (j) => j.status === "Interview"
  ).length;

  const offer = jobs.filter(
    (j) => j.status === "Offer"
  ).length;

  const rejected = jobs.filter(
    (j) => j.status === "Rejected"
  ).length;

  // Badge color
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
        <h1 style={styles.title}>
          💼 Job Tracker Dashboard
        </h1>

        {/* Stats */}
        <div style={styles.statsGrid}>
          <Stat label="Total" value={total} />
          <Stat label="Applied" value={applied} />
          <Stat label="Interview" value={interview} />
          <Stat label="Offers" value={offer} />
          <Stat label="Rejected" value={rejected} />
        </div>

        {/* Form */}
        <JobForm
          company={company}
          setCompany={setCompany}
          position={position}
          setPosition={setPosition}
          status={status}
          setStatus={setStatus}
          addJob={addJob}
        />

        {/* Job List */}
        <div style={styles.list}>
          {jobs.length === 0 && (
            <p style={{ color: "#888" }}>
              No jobs added yet.
            </p>
          )}

          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              deleteJob={deleteJob}
              getColor={getColor}
            />
          ))}
        </div>
      </div>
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
    gridTemplateColumns:
      "repeat(5, 1fr)",
    gap: 10,
    marginBottom: 20,
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
};