import UserProfile from "./UserProfile";

function Dashboard() {
  return (
    <section className="section">
      <h2>User Dashboard</h2>

      <div className="profile-grid">
        <UserProfile username="Rudra" age={22} isAdmin={true} />
        <UserProfile username="Aman" age={25} isAdmin={false} />
        <UserProfile username="Priya" age={24} />
      </div>
    </section>
  );
}

export default Dashboard;