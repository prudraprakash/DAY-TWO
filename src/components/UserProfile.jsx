function UserProfile({ username, age, isAdmin = false }) {
  return (
    <div className="profile-card">
      <h3>{username}</h3>
      <p>Age: {age}</p>
      <p>Role: {isAdmin ? "Admin" : "User"}</p>
    </div>
  );
}

export default UserProfile;