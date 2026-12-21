
import { useState, useEffect, useMemo } from "react";
import { divIcon } from "leaflet";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  Polyline,
  useMap,
  useMapEvents,
} from "react-leaflet";

import calculateDistance from "../utils/distance";

// Handle clicks on the map for distance measurement
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: (event) => {
      onMapClick(event.latlng);
    },
  });

  return null;
}

// Automatically adjust map to filtered locations
function FitMapToPlaces({ places, selectedPlace, routePoints }) {
  const map = useMap();

  useEffect(() => {
    if (selectedPlace || routePoints) return;

    if (places.length > 0) {
      const bounds = places.map((place) => [
        place.lat,
        place.lng,
      ]);

      map.fitBounds(bounds, {
        padding: [50, 50],
        maxZoom: 12,
      });
    }
  }, [places, selectedPlace, routePoints, map]);

  return null;
}

// Zoom to selected location
function ZoomToSelectedPlace({ selectedPlace }) {
  const map = useMap();

  useEffect(() => {
    if (
      selectedPlace &&
      Number.isFinite(Number(selectedPlace.lat)) &&
      Number.isFinite(Number(selectedPlace.lng))
    ) {
      map.flyTo(
        [Number(selectedPlace.lat), Number(selectedPlace.lng)],
        14.5,
        { duration: 1.2 }
      );
    }
  }, [selectedPlace, map]);

  return null;
}

// Zoom to fit calculated route between two points
function FitMapToRoute({ routePoints }) {
  const map = useMap();

  useEffect(() => {
    if (routePoints?.start && routePoints?.end) {
      const bounds = [
        [routePoints.start.lat, routePoints.start.lng],
        [routePoints.end.lat, routePoints.end.lng],
      ];

      map.fitBounds(bounds, {
        padding: [60, 60],
        maxZoom: 13,
      });
    }
  }, [routePoints, map]);

  return null;
}

// Custom location marker generator
const createPlaceMarker = (isSelected) => {
  if (isSelected) {
    return divIcon({
      className: "gis-marker-container",
      html: `
        <div class="gis-pin-wrapper selected">
          <div class="gis-pin-pulse"></div>
          <svg class="gis-pin-svg" width="34" height="42" viewBox="0 0 34 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17 0C7.61 0 0 7.61 0 17C0 27.5 14.5 40.5 16.1 41.9C16.6 42.4 17.4 42.4 17.9 41.9C19.5 40.5 34 27.5 34 17C34 7.61 26.39 0 17 0Z" fill="#0284c7" stroke="#ffffff" stroke-width="2.5"/>
            <circle cx="17" cy="16" r="6" fill="#ffffff"/>
            <circle cx="17" cy="16" r="3.2" fill="#0284c7"/>
          </svg>
        </div>
      `,
      iconSize: [34, 42],
      iconAnchor: [17, 42],
      popupAnchor: [0, -42],
    });
  }

  return divIcon({
    className: "gis-marker-container",
    html: `
      <div class="gis-pin-wrapper">
        <svg class="gis-pin-svg" width="26" height="34" viewBox="0 0 26 34" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M13 0C5.82 0 0 5.82 0 13C0 21.2 11.2 32.8 12.3 33.9C12.7 34.3 13.3 34.3 13.7 33.9C14.8 32.8 26 21.2 26 13C26 5.82 20.18 0 13 0Z" fill="#0f2744" stroke="#ffffff" stroke-width="2"/>
          <circle cx="13" cy="12.5" r="4.5" fill="#38bdf8"/>
        </svg>
      </div>
    `,
    iconSize: [26, 34],
    iconAnchor: [13, 34],
    popupAnchor: [0, -34],
  });
};

// Distance measurement marker generator
const createMeasureMarker = (type) => {
  const isStart = type === "start";
  const color = isStart ? "#10b981" : "#f43f5e";
  const letter = isStart ? "A" : "B";

  return divIcon({
    className: "gis-measure-marker-container",
    html: `
      <div class="gis-measure-pin ${isStart ? "start" : "end"}">
        <svg width="28" height="36" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14 0C6.27 0 0 6.27 0 14C0 22.8 12.1 35.1 13.3 36.3C13.7 36.7 14.3 36.7 14.7 36.3C15.9 35.1 28 22.8 28 14C28 6.27 21.73 0 14 0Z" fill="${color}" stroke="#ffffff" stroke-width="2.2"/>
          <text x="14" y="16.5" fill="#ffffff" font-family="'Inter', system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="middle">${letter}</text>
        </svg>
      </div>
    `,
    iconSize: [28, 36],
    iconAnchor: [14, 36],
    popupAnchor: [0, -36],
  });
};

function MapView({
  places = [],
  selectedPlace,
  routePoints = null,
  onPlaceSelect,
  onClearRoute,
}) {
  const [measurementPoints, setMeasurementPoints] = useState([]);

  // Memoized markers
  const defaultMarker = useMemo(
    () => createPlaceMarker(false),
    []
  );

  const selectedMarker = useMemo(
    () => createPlaceMarker(true),
    []
  );

  const startMeasureMarker = useMemo(
    () => createMeasureMarker("start"),
    []
  );

  const endMeasureMarker = useMemo(
    () => createMeasureMarker("end"),
    []
  );

  // Include the selected municipality in the map markers.
  // If it already exists in the original places, update its coordinates.
  const mapPlaces = useMemo(() => {
    if (!selectedPlace) return places;

    const selectedName =
      selectedPlace.name || selectedPlace.municipality_name;

    const latitude = Number(selectedPlace.lat);
    const longitude = Number(selectedPlace.lng);

    if (
      !selectedName ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude)
    ) {
      return places;
    }

    const selectedLocation = {
      ...selectedPlace,
      name: selectedName,
      lat: latitude,
      lng: longitude,
    };

    const alreadyExists = places.some(
      (place) => place.name === selectedName
    );

    if (alreadyExists) {
      return places.map((place) =>
        place.name === selectedName
          ? {
              ...place,
              ...selectedLocation,
              district:
                selectedLocation.district || place.district,
            }
          : place
      );
    }

    return [...places, selectedLocation];
  }, [places, selectedPlace]);

  // Handle map clicks to select measurement points
  const handleMapClick = (clickedLocation) => {
    if (routePoints && onClearRoute) {
      onClearRoute();
    }

    setMeasurementPoints((previousPoints) => {
      if (previousPoints.length === 2) {
        return [clickedLocation];
      }

      return [...previousPoints, clickedLocation];
    });
  };

  // Calculate distance after selecting two points
  const distance =
    measurementPoints.length === 2
      ? calculateDistance(
          measurementPoints[0].lat,
          measurementPoints[0].lng,
          measurementPoints[1].lat,
          measurementPoints[1].lng
        )
      : null;

  // Clear measurement points
  const clearMeasurement = () => {
    setMeasurementPoints([]);

    if (onClearRoute) {
      onClearRoute();
    }
  };

  // Determine line coordinates
  const linePoints = useMemo(() => {
    if (measurementPoints.length === 2) {
      return measurementPoints;
    }

    if (routePoints?.start && routePoints?.end) {
      return [
        {
          lat: routePoints.start.lat,
          lng: routePoints.start.lng,
        },
        {
          lat: routePoints.end.lat,
          lng: routePoints.end.lng,
        },
      ];
    }

    return null;
  }, [measurementPoints, routePoints]);

  return (
    <div className="map-view-wrapper">
      <MapContainer
        center={[27.6298, 85.5214]}
        zoom={12}
        style={{ height: "100%", width: "100%" }}
        dragging={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />

        <MapClickHandler onMapClick={handleMapClick} />

        <FitMapToPlaces
          places={mapPlaces}
          selectedPlace={selectedPlace}
          routePoints={routePoints}
        />

        <ZoomToSelectedPlace
          selectedPlace={selectedPlace}
        />

        <FitMapToRoute routePoints={routePoints} />

        {/* Original places + selected municipality markers */}
        {mapPlaces.map((place, index) => {
          const isSelected =
            selectedPlace &&
            selectedPlace.name === place.name;

          return (
            <Marker
              key={`${place.name}-${index}`}
              position={[place.lat, place.lng]}
              icon={
                isSelected
                  ? selectedMarker
                  : defaultMarker
              }
              eventHandlers={{
                click: () => {
                  if (onPlaceSelect) {
                    onPlaceSelect(place);
                  }
                },
              }}
            >
              <Tooltip
                direction="top"
                offset={[0, isSelected ? -38 : -32]}
                opacity={0.95}
                className="gis-marker-tooltip"
              >
                <div className="tooltip-content">
                  <strong>{place.name}</strong>
                  <span className="tooltip-sub">
                    ({place.district || place.municipality_type || "Location"})
                  </span>
                </div>
              </Tooltip>

              <Popup className="gis-custom-popup">
                <div className="popup-card">
                  <div className="popup-header">
                    <h3>{place.name}</h3>
                    <span className="popup-district-badge">
                      {place.district || place.municipality_type || "Location"}
                    </span>
                  </div>

                  <div className="popup-coords-grid">
                    <div className="coord-row">
                      <span className="coord-label">
                        Latitude:
                      </span>
                      <span className="coord-value">
                        {Number(place.lat).toFixed(5)}° N
                      </span>
                    </div>

                    <div className="coord-row">
                      <span className="coord-label">
                        Longitude:
                      </span>
                      <span className="coord-value">
                        {Number(place.lng).toFixed(5)}° E
                      </span>
                    </div>
                  </div>

                  {onPlaceSelect && (
                    <button
                      type="button"
                      className="popup-select-btn"
                      onClick={() => onPlaceSelect(place)}
                    >
                      {isSelected
                        ? "Selected Location"
                        : "Select & Highlight"}
                    </button>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Measurement markers */}
        {measurementPoints.map((point, index) => (
          <Marker
            key={`measure-${index}-${point.lat}-${point.lng}`}
            position={point}
            icon={
              index === 0
                ? startMeasureMarker
                : endMeasureMarker
            }
          >
            <Popup className="gis-custom-popup">
              <div className="popup-card">
                <div className="popup-header">
                  <h3>
                    {index === 0
                      ? "Point A (Start)"
                      : "Point B (Destination)"}
                  </h3>
                </div>

                <div className="popup-coords-grid">
                  <div className="coord-row">
                    <span className="coord-label">
                      Latitude:
                    </span>
                    <span className="coord-value">
                      {point.lat.toFixed(5)}° N
                    </span>
                  </div>

                  <div className="coord-row">
                    <span className="coord-label">
                      Longitude:
                    </span>
                    <span className="coord-value">
                      {point.lng.toFixed(5)}° E
                    </span>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Distance measurement lines */}
        {linePoints && (
          <>
            <Polyline
              positions={linePoints}
              pathOptions={{
                color: "#38bdf8",
                weight: 8,
                opacity: 0.45,
                lineCap: "round",
              }}
            />

            <Polyline
              positions={linePoints}
              pathOptions={{
                color: "#0284c7",
                weight: 3.5,
                dashArray: "6, 8",
                lineCap: "round",
                opacity: 0.95,
              }}
            />
          </>
        )}
      </MapContainer>

      {/* Floating Measurement Overlay Card */}
      <div className="map-measure-card">
        <div className="measure-card-header">
          <div className="measure-title-group">
            <span className="measure-icon">📏</span>
            <h4>Interactive Distance Measurement</h4>
          </div>

          {(measurementPoints.length > 0 || routePoints) && (
            <button
              type="button"
              className="measure-clear-btn"
              onClick={clearMeasurement}
              title="Clear current measurement"
            >
              Clear
            </button>
          )}
        </div>

        {measurementPoints.length === 0 && !routePoints && (
          <div className="measure-step-hint">
            <span className="step-pill">Step 1</span>
            <p>
              Click anywhere on the map to set starting point (A).
            </p>
          </div>
        )}

        {measurementPoints.length === 1 && (
          <div className="measure-step-hint in-progress">
            <span className="step-pill active">Step 2</span>
            <p>
              Now click destination point (B) on the map.
            </p>
          </div>
        )}

        {distance !== null && (
          <div className="measure-result-box">
            <div className="result-metric-row">
              <span className="result-metric-label">
                Great-Circle Distance:
              </span>
              <strong className="result-metric-km">
                {distance.toFixed(2)} km
              </strong>
            </div>

            <div className="result-metric-sub">
              <span>
                {Math.round(distance * 1000).toLocaleString()} metres
              </span>
              <span>•</span>
              <span>
                {(distance * 0.621371).toFixed(2)} miles
              </span>
            </div>
          </div>
        )}

        {routePoints && measurementPoints.length === 0 && (
          <div className="measure-result-box">
            <div className="result-metric-row">
              <span className="result-metric-label">
                Route: {routePoints.start.name} → {routePoints.end.name}
              </span>

              <strong className="result-metric-km">
                {routePoints.distance.toFixed(2)} km
              </strong>
            </div>

            <div className="result-metric-sub">
              <span>
                {Math.round(routePoints.distance * 1000).toLocaleString()} metres
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MapView;
