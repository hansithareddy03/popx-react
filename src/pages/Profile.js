function Profile() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
      }}
    >
      <div className="profile-header">Account Settings</div>

      <div className="profile-top">
        <div style={{ position: "relative" }}>
          <img
            className="profile-photo"
            src="https://i.pravatar.cc/100?img=5"
            alt="profile"
          />
          <div className="camera-badge">📷</div>
        </div>
        <div>
          <p className="profile-name">Marry Doe</p>
          <p className="profile-email">Marry@Gmail.Com</p>
        </div>
      </div>

      <p className="profile-bio">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
        Magna Aliquyam Erat, Sed Diam
      </p>

      <div className="dotted-line"></div>

      <div className="dotted-line" style={{ marginTop: "auto" }}></div>
    </div>
  );
}

export default Profile;