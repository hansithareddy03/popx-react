import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [isAgency, setIsAgency] = useState("yes");

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
      }}
    >
      <h2 className="signup-heading">Create your<br />PopX account</h2>

      <div className="field-group">
        <label className="field-label">
          Full Name<span className="required-star">*</span>
        </label>
        <input className="field-input" placeholder="Marry Doe" />
      </div>

      <div className="field-group">
        <label className="field-label">
          Phone number<span className="required-star">*</span>
        </label>
        <input className="field-input" placeholder="Marry Doe" />
      </div>

      <div className="field-group">
        <label className="field-label">
          Email address<span className="required-star">*</span>
        </label>
        <input className="field-input" placeholder="Marry Doe" />
      </div>

      <div className="field-group">
        <label className="field-label">
          Password<span className="required-star">*</span>
        </label>
        <input className="field-input" type="password" placeholder="Marry Doe" />
      </div>

      <div className="field-group">
        <label className="field-label">Company name</label>
        <input className="field-input" placeholder="Marry Doe" />
      </div>

      <p style={{ fontSize: "14px", fontWeight: 600, marginBottom: "10px" }}>
        Are you an Agency?<span className="required-star">*</span>
      </p>
      <div className="agency-row">
        <label>
          <input
            type="radio"
            name="agency"
            checked={isAgency === "yes"}
            onChange={() => setIsAgency("yes")}
          />
          Yes
        </label>
        <label>
          <input
            type="radio"
            name="agency"
            checked={isAgency === "no"}
            onChange={() => setIsAgency("no")}
          />
          No
        </label>
      </div>

      <button
        className="btn-primary"
        style={{ marginTop: "auto", marginBottom: "20px" }}
        onClick={() => navigate("/profile")}
      >
        Create Account
      </button>
    </div>
  );
}

export default Signup;