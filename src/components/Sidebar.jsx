
import { useState } from "react";
import DistanceCalculator from "./DistanceCalculator";
import LocationExplorer from "./LocationExplorer";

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
  onMunicipalitySelect,
}) {
  const [internalTab, setInternalTab] = useState(activeTab);

  const currentTab = onTabChange ? activeTab : internalTab;
  const setTab = onTabChange || setInternalTab;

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
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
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
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2v20" />
            <path d="m4.93 4.93 14.14 14.14" />
            <path d="m19.07 4.93-14.14 14.14" />
          </svg>

          Distance Tool
        </button>

      </div>

      {/* Location Explorer / Distance Calculator */}
      {currentTab === "explore" ? (

        <div className="sidebar-tab-content">
          <LocationExplorer
            onMunicipalitySelect={onMunicipalitySelect}
          />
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
