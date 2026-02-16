import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    userId: "",
    userName: "",
    userPassword: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const json = await res.json();

      if (json.status?.startsWith("S")) {
        setMessage("회원가입 성공 🎉");
        setTimeout(() => navigate("/"), 1500);
      } else {
        setMessage(json.message || "회원가입 실패");
      }
    } catch (err) {
      setMessage("서버 연결 실패");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ marginBottom: 24 }}>회원가입</h2>

        <form onSubmit={onSubmit} style={styles.form}>
          <input
            name="userId"
            placeholder="아이디"
            value={form.userId}
            onChange={onChange}
            style={styles.input}
          />
          <input
            name="userName"
            placeholder="이름"
            value={form.userName}
            onChange={onChange}
            style={styles.input}
          />
          <input
            name="userPassword"
            type="password"
            placeholder="비밀번호"
            value={form.userPassword}
            onChange={onChange}
            style={styles.input}
          />

          <button style={styles.primaryBtn} disabled={loading}>
            {loading ? "가입 중..." : "가입하기"}
          </button>
        </form>

        {message && (
          <p style={{ marginTop: 16, color: "#444" }}>{message}</p>
        )}

        <button
          style={styles.backBtn}
          onClick={() => navigate("/")}
        >
          ← 홈으로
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
    padding: 32,
    borderRadius: 16,
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    width: 360,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  input: {
    padding: "10px 14px",
    borderRadius: 10,
    border: "1px solid #ddd",
    fontSize: 14,
  },
  primaryBtn: {
    marginTop: 8,
    padding: "12px",
    borderRadius: 10,
    border: "none",
    background: "#111",
    color: "white",
    fontWeight: 600,
    cursor: "pointer",
  },
  backBtn: {
    marginTop: 16,
    background: "none",
    border: "none",
    color: "#666",
    cursor: "pointer",
  },
};
