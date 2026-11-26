
import "./Header.css";

function Header() {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">PERSONAL FINANCE</p>
        <h1>Dashboard</h1>
        <p className="subheading">
          Welcome back! Here's your financial overview.
        </p>
      </div>

      <div className="today-badge">
        <span>●</span> Your money, organized
      </div>
    </header>
  );
}

export default Header;
