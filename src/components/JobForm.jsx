export default function JobForm({
    company,
    setCompany,
    position,
    setPosition,
    status,
    setStatus,
    addJob,
}) {
    return (
        <div style={styles.form}>
        <input
            placeholder="Company"
            value={company}
            onChange={(e) =>
            setCompany(e.target.value)
            }
            style={styles.input}
        />

        <input
            placeholder="Position"
            value={position}
            onChange={(e) =>
            setPosition(e.target.value)
            }
            style={styles.input}
        />

        <select
            value={status}
            onChange={(e) =>
            setStatus(e.target.value)
            }
            style={styles.input}
        >
            <option>Applied</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
        </select>

        <button
            onClick={addJob}
            style={styles.button}
        >
            Add Job
        </button>
        </div>
    );
}

const styles = {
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
};