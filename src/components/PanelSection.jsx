import { useState } from "react";

function PanelSection() {
  const [isAdmin, setIsAdmin] = useState(true);

  return (
    <section className="section">
      <h2>Panel Access</h2>

      <button onClick={() => setIsAdmin(!isAdmin)}>
        Switch Panel
      </button>

      {isAdmin ? (
        <div className="panel admin">
          <h3>Admin Panel</h3>
          <p>Manage users and settings</p>
        </div>
      ) : (
        <div className="panel user">
          <h3>User Panel</h3>
          <p>Welcome to your dashboard</p>
        </div>
      )}
    </section>
  );
}

export default PanelSection;