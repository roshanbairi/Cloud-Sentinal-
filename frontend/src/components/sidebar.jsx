function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>☁ CloudOps</h2>
        <h2>Sentinel</h2>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav className="sidebar-nav">
        <a href="#overview" className="nav-link active">
          ◫ Overview
        </a>

        <a href="#infrastructure" className="nav-link">
          ▣ Infrastructure
        </a>

        <a href="#monitoring" className="nav-link">
          ◷ Monitoring
        </a>

        <a href="#incidents" className="nav-link">
          ⚠ Incidents
        </a>

        <a href="#settings" className="nav-link">
          ⚙ Settings
        </a>
      </nav>

      <div className="sidebar-footer">
        CloudOps Sentinel v1.0
      </div>
    </aside>
  );
}

export default Sidebar;