export default function JobCard({
    job,
    deleteJob,
    getColor,
}) {
    return (
        <div style={styles.card}>
            <div>
                <h3 style={{ margin: 0 }}>
                {job.company}
                </h3>

                <p style={{ margin: "5px 0" }}>
                {job.position}
                </p>

                <span
                style={{
                    ...styles.badge,
                    background: getColor(job.status),
                }}
                >
                {job.status}
                </span>
            </div>

            <button
                onClick={() => deleteJob(job.id)}
                style={styles.deleteBtn}
            >
                Delete
            </button>
        </div>
    );
}

const styles = {
  card: {
    background: "#1e293b",
    padding: 15,
    borderRadius: 10,
    display: "flex",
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