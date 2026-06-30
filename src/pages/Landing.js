import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        minHeight: "100vh",
      }}
    >
      <h1 className="heading" style={{ marginBottom: "4px" }}>
        Welcome to PopX
      </h1>
      <p className="subtext" style={{ marginBottom: "8px" }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <div>
        <button className="btn-primary" onClick={() => navigate("/signup")}>
          Create Account
        </button>
        <button className="btn-secondary" onClick={() => navigate("/login")}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Landing;