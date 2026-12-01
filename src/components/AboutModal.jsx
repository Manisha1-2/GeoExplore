function AboutModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="modal-badge">Project Information</span>
            <h2>About GeoExplore</h2>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close About modal"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <p className="modal-intro">
            <strong>GeoExplore (GIS Location Finder)</strong> is an interactive Geographic Information System (GIS) application built with React, Leaflet, and OpenStreetMap to explore, search, and calculate distances across key locations in Nepal.
          </p>

          <div className="about-section-block">
            <h3>🎯 Project Purpose</h3>
            <p>
              The goal of this application is to make spatial exploration simple and intuitive. It allows users to visualize points of interest in Kavre and Sindhupalchowk districts, inspect exact geographic coordinates (latitude and longitude), and compute accurate great-circle distances.
            </p>
          </div>

          <div className="about-section-block">
            <h3>⚡ Main Features</h3>
            <ul className="about-features-list">
              <li>
                <strong>Interactive Map:</strong> Smooth zooming, panning, and responsive marker navigation powered by OpenStreetMap.
              </li>
              <li>
                <strong>District & Location Filtering:</strong> Quick-filter by district (Kavre, Sindhupalchowk) and select specific points to center and inspect.
              </li>
              <li>
                <strong>Distance Calculator:</strong> Select two locations from the database to compute the geodesic distance with the mathematical Haversine formula, complete with kilometer and meter measurements.
              </li>
              <li>
                <strong>Direct Map Measurement:</strong> Click any two points directly on the map canvas to measure real-time distance with connecting polylines.
              </li>
              <li>
                <strong>Selected Marker Highlighting:</strong> Visual cues with animated radar pulse rings to clearly identify selected locations.
              </li>
            </ul>
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="modal-primary-btn"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default AboutModal;
