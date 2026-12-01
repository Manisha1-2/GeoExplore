
function Navbar({
  district = "All",
  totalPlaces = 12,
  activeTab = "explore",
  onTabChange,
  onResetView,
  onOpenAbout,
  isAboutOpen = false,
}) {
  return (
    <nav className="navbar">
      <div
        className="logo"
        onClick={onResetView}
        role="button"
        tabIndex={0}
        title="GeoExplore - Click to reset view"
      >
        <div className="logo-badge">
          <svg
            className="logo-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
            <path d="M2 12h20" />
          </svg>
        </div>
        <div className="logo-title-group">
          <h2>GeoExplore</h2>
          <span className="logo-subtitle">GIS Spatial Intelligence</span>
        </div>
      </div>

      <div className="nav-telemetry">
        <span className="telemetry-pill">
          <span className="telemetry-dot"></span>
          <span className="telemetry-label">Active:</span>
          <strong>{district === "All" ? "All Districts" : district}</strong>
          <span className="telemetry-separator">•</span>
          <span>{totalPlaces} Points</span>
        </span>
      </div>

      <div className="nav-links">
        <a
          href="/"
          className={activeTab === "explore" && !isAboutOpen ? "nav-link active" : "nav-link"}
          onClick={(e) => {
            e.preventDefault();
            if (onTabChange) onTabChange("explore");
          }}
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          </svg>
          Dashboard
        </a>
        <a
          href="#districts"
          className="nav-link"
          onClick={(e) => {
            e.preventDefault();
            if (onTabChange) onTabChange("explore");
          }}
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
            <line x1="8" y1="2" x2="8" y2="18" />
            <line x1="16" y1="6" x2="16" y2="22" />
          </svg>
          Districts
        </a>
        <a
          href="#calculator"
          className={activeTab === "calculator" && !isAboutOpen ? "nav-link active" : "nav-link"}
          onClick={(e) => {
            e.preventDefault();
            if (onTabChange) onTabChange("calculator");
          }}
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="4" y="2" width="16" height="20" rx="2" />
            <line x1="8" y1="6" x2="16" y2="6" />
            <line x1="16" y1="14" x2="16" y2="18" />
            <path d="M16 10h.01" />
            <path d="M12 10h.01" />
            <path d="M8 10h.01" />
            <path d="M12 14h.01" />
            <path d="M8 14h.01" />
            <path d="M12 18h.01" />
            <path d="M8 18h.01" />
          </svg>
          Distance Tool
        </a>
        <a
          href="#about"
          className={isAboutOpen ? "nav-link active" : "nav-link"}
          onClick={(e) => {
            e.preventDefault();
            if (onOpenAbout) onOpenAbout();
          }}
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          About
        </a>
        {onResetView && (
          <button
            type="button"
            className="nav-reset-btn"
            onClick={onResetView}
            title="Reset map and filters to initial state"
          >
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Reset Extent
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
