
import { useState } from "react";
import calculateDistance from "../utils/distance";

function DistanceCalculator({
  places = [],
  onRouteCalculated,
  onClearRoute,
}) {
  const [startPlace, setStartPlace] = useState("");
  const [endPlace, setEndPlace] = useState("");
  const [distance, setDistance] = useState(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    setError("");

    if (!startPlace || !endPlace) {
      setError("Please select both a starting location and a destination.");
      setDistance(null);
      if (onClearRoute) onClearRoute();
      return;
    }

    if (startPlace === endPlace) {
      setError("Starting location and destination cannot be the same.");
      setDistance(null);
      if (onClearRoute) onClearRoute();
      return;
    }

    const start = places.find((place) => place.name === startPlace);
    const end = places.find((place) => place.name === endPlace);

    if (!start || !end) {
      setError("Invalid locations selected.");
      setDistance(null);
      if (onClearRoute) onClearRoute();
      return;
    }

    const result = calculateDistance(
      start.lat,
      start.lng,
      end.lat,
      end.lng
    );

    setDistance(result);

    if (onRouteCalculated) {
      onRouteCalculated({ start, end, distance: result });
    }
  };

  const handleSwap = () => {
    if (!startPlace && !endPlace) return;
    const previousStart = startPlace;
    const previousEnd = endPlace;
    setStartPlace(previousEnd);
    setEndPlace(previousStart);
    setDistance(null);
    setError("");
    if (onClearRoute) onClearRoute();
  };

  const handleClear = () => {
    setStartPlace("");
    setEndPlace("");
    setDistance(null);
    setError("");
    if (onClearRoute) onClearRoute();
  };

  const startObj = places.find((p) => p.name === startPlace);
  const endObj = places.find((p) => p.name === endPlace);

  return (
    <div className="distance-calculator">
      <div className="calc-header">
        <div className="calc-header-icon">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
          </svg>
        </div>
        <div>
          <h3>Distance Calculator</h3>
          <p>Calculate great-circle distance between two locations</p>
        </div>
      </div>

      <div className="calc-inputs-wrapper">
        {/* Starting Point Field */}
        <div className="calc-field">
          <div className="calc-label-row">
            <span className="location-pin-indicator start">A</span>
            <label htmlFor="calc-start">Starting Location</label>
          </div>
          <select
            id="calc-start"
            value={startPlace}
            onChange={(e) => {
              setStartPlace(e.target.value);
              setDistance(null);
              setError("");
            }}
          >
            <option value="">Select Starting Place</option>
            {places.map((place) => (
              <option key={`start-${place.name}`} value={place.name}>
                {place.name} ({place.district})
              </option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="calc-swap-wrapper">
          <button
            type="button"
            className="calc-swap-btn"
            onClick={handleSwap}
            title="Swap Origin & Destination"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </button>
        </div>

        {/* Destination Field */}
        <div className="calc-field">
          <div className="calc-label-row">
            <span className="location-pin-indicator end">B</span>
            <label htmlFor="calc-end">Destination</label>
          </div>
          <select
            id="calc-end"
            value={endPlace}
            onChange={(e) => {
              setEndPlace(e.target.value);
              setDistance(null);
              setError("");
            }}
          >
            <option value="">Select Destination</option>
            {places.map((place) => (
              <option key={`end-${place.name}`} value={place.name}>
                {place.name} ({place.district})
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="calc-error-banner">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <div className="calc-actions">
        <button
          type="button"
          className="calc-primary-btn"
          onClick={handleCalculate}
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          >
            <line x1="4" y1="12" x2="20" y2="12" />
            <polyline points="14 6 20 12 14 18" />
          </svg>
          Calculate Distance
        </button>

        {(startPlace || endPlace || distance !== null) && (
          <button
            type="button"
            className="calc-secondary-btn"
            onClick={handleClear}
          >
            Clear
          </button>
        )}
      </div>

      {distance !== null && startObj && endObj && (
        <div className="distance-result">
          <div className="result-header">
            <span className="result-badge">Geodesic Distance</span>
            <span className="result-calc-method">Haversine Model</span>
          </div>

          <div className="result-main-value">
            <span className="result-km">{distance.toFixed(2)}</span>
            <span className="result-unit">km</span>
          </div>

          <div className="result-sub-metrics">
            <div className="sub-metric">
              <span className="sub-metric-label">Metres:</span>
              <strong>{Math.round(distance * 1000).toLocaleString()} m</strong>
            </div>
            <div className="sub-metric">
              <span className="sub-metric-label">Miles:</span>
              <strong>{(distance * 0.621371).toFixed(2)} mi</strong>
            </div>
          </div>

          <div className="result-route-preview">
            <div className="route-node">
              <span className="node-marker start">A</span>
              <div className="node-info">
                <strong>{startObj.name}</strong>
                <span>{startObj.district} ({startObj.lat.toFixed(4)}, {startObj.lng.toFixed(4)})</span>
              </div>
            </div>
            <div className="route-line-connector"></div>
            <div className="route-node">
              <span className="node-marker end">B</span>
              <div className="node-info">
                <strong>{endObj.name}</strong>
                <span>{endObj.district} ({endObj.lat.toFixed(4)}, {endObj.lng.toFixed(4)})</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DistanceCalculator;
