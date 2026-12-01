
import { useState } from "react";
import DistanceCalculator from "./DistanceCalculator";

function Sidebar({
  district,
  onDistrictChange,
  places,
  allPlaces = [],
  selectedPlace,
  onPlaceSelect,
  activeTab = "explore",
  onTabChange,
  onRouteCalculated,
  onClearRoute,
}) {
  const [internalTab, setInternalTab] = useState(activeTab);

  const currentTab = onTabChange ? activeTab : internalTab;
  const setTab = onTabChange || setInternalTab;

  const handlePlaceChange = (event) => {
    const place = places.find(
      (item) => item.name === event.target.value
    );

    onPlaceSelect(place || null);
  };

  const selectedPlaceObj = places.find(
    (item) => item.name === selectedPlace || item.name === selectedPlace?.name
  );

  const placesForCalculator = allPlaces.length > 0 ? allPlaces : places;

  return (
    <section className="filter-section" id="districts">
      {/* Sidebar Navigation Tabs */}
      <div className="sidebar-tabs">
        <button
          type="button"
          className={currentTab === "explore" ? "tab-btn active" : "tab-btn"}
          onClick={() => setTab("explore")}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Locations ({places.length})
        </button>

        <button
          type="button"
          className={currentTab === "calculator" ? "tab-btn active" : "tab-btn"}
          onClick={() => setTab("calculator")}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2v20" />
            <path d="m4.93 4.93 14.14 14.14" />
            <path d="m19.07 4.93-14.14 14.14" />
          </svg>
          Distance Tool
        </button>
      </div>

      {currentTab === "explore" ? (
        <div className="sidebar-tab-content">
          <div className="filter-heading">
            <div className="filter-title-row">
              <h2>Explore Locations</h2>
              <span className="places-count-badge">{places.length} found</span>
            </div>
            <p>Filter by district and select a point of interest to zoom and view coordinates.</p>
          </div>

          {/* Quick District Filter Buttons */}
          <div className="district-quick-filters">
            <span className="quick-filter-label">Quick Filter:</span>
            <div className="pill-group">
              <button
                type="button"
                className={district === "All" ? "district-pill active" : "district-pill"}
                onClick={() => onDistrictChange("All")}
              >
                All
              </button>
              <button
                type="button"
                className={district === "Kavre" ? "district-pill active" : "district-pill"}
                onClick={() => onDistrictChange("Kavre")}
              >
                Kavre
              </button>
              <button
                type="button"
                className={district === "Sindhupalchowk" ? "district-pill active" : "district-pill"}
                onClick={() => onDistrictChange("Sindhupalchowk")}
              >
                Sindhupalchowk
              </button>
            </div>
          </div>

          <div className="filter-controls">
            {/* District Dropdown */}
            <div className="filter-group">
              <label htmlFor="district">District</label>
              <div className="select-container">
                <select
                  id="district"
                  value={district}
                  onChange={(event) =>
                    onDistrictChange(event.target.value)
                  }
                >
                  <option value="All">All Districts</option>
                  <option value="Kavre">Kavre</option>
                  <option value="Sindhupalchowk">
                    Sindhupalchowk
                  </option>
                </select>
                <span className="select-arrow">▼</span>
              </div>
            </div>

            {/* Place Dropdown */}
            <div className="filter-group">
              <label htmlFor="place">Location</label>
              <div className="select-container">
                <select
                  id="place"
                  value={typeof selectedPlace === "object" ? selectedPlace?.name || "" : selectedPlace || ""}
                  onChange={handlePlaceChange}
                >
                  <option value="">All Locations</option>
                  {places.map((place) => (
                    <option key={place.name} value={place.name}>
                      {place.name} ({place.district})
                    </option>
                  ))}
                </select>
                <span className="select-arrow">▼</span>
              </div>
            </div>
          </div>

          {/* Selected Location Inspector Card */}
          {selectedPlaceObj && (
            <div className="selected-location-card">
              <div className="selected-card-header">
                <div>
                  <span className="selected-badge">Selected Location</span>
                  <h3>{selectedPlaceObj.name}</h3>
                </div>
                <button
                  type="button"
                  className="card-close-btn"
                  onClick={() => onPlaceSelect(null)}
                  title="Clear selected place"
                >
                  ✕
                </button>
              </div>

              <div className="selected-card-meta">
                <div className="meta-item">
                  <span className="meta-label">District:</span>
                  <span className="meta-value district-tag">{selectedPlaceObj.district}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Coordinates:</span>
                  <span className="meta-value coords">
                    {selectedPlaceObj.lat.toFixed(4)}°N, {selectedPlaceObj.lng.toFixed(4)}°E
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Location Directory List */}
          <div className="location-directory">
            <h4 className="directory-heading">
              <span>Points in {district === "All" ? "Database" : district}</span>
              <span className="directory-count">({places.length})</span>
            </h4>

            <div className="directory-list">
              {places.map((place) => {
                const isSelected =
                  (selectedPlaceObj && selectedPlaceObj.name === place.name) ||
                  (selectedPlace && (selectedPlace === place.name || selectedPlace.name === place.name));

                return (
                  <div
                    key={place.name}
                    className={isSelected ? "directory-card selected" : "directory-card"}
                    onClick={() => onPlaceSelect(place)}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="card-pin-icon">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                      </svg>
                    </div>

                    <div className="card-body">
                      <div className="card-top-row">
                        <strong className="place-name">{place.name}</strong>
                        <span className="place-district">{place.district}</span>
                      </div>
                      <div className="card-coords">
                        {place.lat.toFixed(4)}° N, {place.lng.toFixed(4)}° E
                      </div>
                    </div>

                    <div className="card-action-arrow">
                      ›
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="sidebar-tab-content">
          <DistanceCalculator
            places={placesForCalculator}
            onRouteCalculated={onRouteCalculated}
            onClearRoute={onClearRoute}
          />
        </div>
      )}
    </section>
  );
}

export default Sidebar;
