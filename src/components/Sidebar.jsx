
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">₹</div>
        <span>MoneyMate</span>
      </div>

      <p className="menu-label">WORKSPACE</p>

      <div className="nav-item active">
        ▦ <span>Dashboard</span>
      </div>

      <div className="nav-item">
        ↕ <span>Transactions</span>
      </div>

      <div className="nav-item">
        ◷ <span>Savings</span>
      </div>

      <div className="sidebar-bottom">
        <div className="avatar">M</div>
        <div>
          <strong>My Wallet</strong>
          <p>Personal finance</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
