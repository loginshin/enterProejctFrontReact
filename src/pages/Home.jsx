import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={{ marginBottom: 8 }}>Enter Project</h1>
        <p style={{ color: "#666", marginBottom: 24 }}>
          백엔드 API 연동 테스트 포트폴리오
        </p>

        <button
          style={styles.primaryBtn}
          onClick={() => navigate("/signup")}
        >
          회원가입
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8",
  },
  card: {
    background: "white",
    padding: 40,
    borderRadius: 16,
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    textAlign: "center",
  },
  primaryBtn: {
    padding: "12px 24px",
    borderRadius: 10,
    border: "none",
    background: "#111",
    color: "white",
    fontWeight: 600,
    cursor: "pointer",
  },
};
