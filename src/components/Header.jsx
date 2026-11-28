
import "./Header.css";

function Header() {
  return (
    <header className="topbar">
      <div className="header-title">
        <p className="eyebrow">PERSONAL FINANCE</p>
        <h1>Dashboard</h1>
        <p className="subheading">
          Welcome back! Here's your financial overview.
        </p>
      </div>
    </header>
  );
}

export default Header;
