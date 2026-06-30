import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  return (
    <div>
      <h2 className="heading">Signin to your<br />PopX account</h2>
      <p className="subtext">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <div className="field-group">
        <label className="field-label">
          Email Address<span className="required-star">*</span>
        </label>
        <input className="field-input" type="email" placeholder="Enter email address" />
      </div>
      <div className="field-group">
        <label className="field-label">
          Password<span className="required-star">*</span>
        </label>
        <input className="field-input" type="password" placeholder="Enter password" />
      </div>
      <button className="btn-primary" onClick={() => navigate("/profile")}>
        Login
      </button>
    </div>
  );
}

export default Login;