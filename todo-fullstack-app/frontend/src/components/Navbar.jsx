const Navbar = ({ user, onLogout }) => {
  return (
    <header className="navbar">
      <div>
        <h1>TaskFlow Todo</h1>
        <p>Manage tasks securely across devices.</p>
      </div>
      <div className="navbar-right">
        <span className="welcome-text">Hi, {user?.name}</span>
        <button className="secondary-btn" onClick={onLogout}>Logout</button>
      </div>
    </header>
  );
};

export default Navbar;
