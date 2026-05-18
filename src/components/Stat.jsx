export default function Stat({ label, value}) {
    return (
        <div style={styles.statBox}>
            <h2 style={{ margin: 0}}>{value}</h2>
            <p style={{ margin: 0, color: "#94a3b8"}}>
                {label}
            </p>
        </div>
    );
}

const styles = {
    statBox: {
        background: "#1e293b",
        padding: 15,
        borderRadius: 10,
        textAlgin: "center",
    }
}