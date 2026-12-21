
import { useEffect, useState } from "react";

function LocationExplorer({ onMunicipalitySelect }) {
  const API = "http://localhost/geoexplorer-api";

  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [municipalities, setMunicipalities] = useState([]);

  const [provinceId, setProvinceId] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [municipalityId, setMunicipalityId] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch all provinces
  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const response = await fetch(`${API}/get_provinces.php`);

        if (!response.ok) {
          throw new Error("Unable to load provinces.");
        }

        const data = await response.json();
        setProvinces(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchProvinces();
  }, []);

  // Fetch districts when province changes
  useEffect(() => {
    if (!provinceId) {
      setDistricts([]);
      setDistrictId("");
      setMunicipalities([]);
      setMunicipalityId("");
      return;
    }

    const fetchDistricts = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `${API}/get_districts.php?province_id=${provinceId}`
        );

        if (!response.ok) {
          throw new Error("Unable to load districts.");
        }

        const data = await response.json();
        setDistricts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDistricts();
  }, [provinceId]);

  // Fetch municipalities when district changes
  useEffect(() => {
    if (!districtId) {
      setMunicipalities([]);
      setMunicipalityId("");
      return;
    }

    const fetchMunicipalities = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `${API}/get_municipalities.php?district_id=${districtId}`
        );

        if (!response.ok) {
          throw new Error("Unable to load municipalities.");
        }

        const data = await response.json();
        setMunicipalities(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMunicipalities();
  }, [districtId]);

  // Handle province selection
  const handleProvinceChange = (e) => {
    setProvinceId(e.target.value);
    setDistrictId("");
    setMunicipalityId("");

    setDistricts([]);
    setMunicipalities([]);

    setError("");

    onMunicipalitySelect?.(null);
  };

  // Handle district selection
  const handleDistrictChange = (e) => {
    setDistrictId(e.target.value);
    setMunicipalityId("");

    setMunicipalities([]);
    setError("");

    onMunicipalitySelect?.(null);
  };

  // Handle municipality selection
  const handleMunicipalityChange = (e) => {
    const selectedId = e.target.value;

    setMunicipalityId(selectedId);

    const selectedMunicipality = municipalities.find(
      (item) => String(item.id) === selectedId
    );

    if (selectedMunicipality) {
      onMunicipalitySelect?.({
        ...selectedMunicipality,
        lat: Number(selectedMunicipality.latitude),
        lng: Number(selectedMunicipality.longitude),
      });
    } else {
      onMunicipalitySelect?.(null);
    }
  };

  const selectedMunicipality = municipalities.find(
    (item) => String(item.id) === municipalityId
  );

  return (
    <div className="location-explorer">
      <div className="filter-heading">
        <h2>Location Explorer</h2>

        <p>
          Explore all provinces, districts and
          municipalities of Nepal.
        </p>
      </div>

      <div className="filter-controls">

        {/* Province Dropdown */}
        <div className="filter-group">
          <label htmlFor="province">Province</label>

          <div className="select-container">
            <select
              id="province"
              value={provinceId}
              onChange={handleProvinceChange}
            >
              <option value="">Select Province</option>

              {provinces.map((province) => (
                <option key={province.id} value={province.id}>
                  {province.province_name.trim()}
                </option>
              ))}
            </select>

            <span className="select-arrow">▼</span>
          </div>
        </div>

        {/* District Dropdown */}
        <div className="filter-group">
          <label htmlFor="api-district">District</label>

          <div className="select-container">
            <select
              id="api-district"
              value={districtId}
              disabled={!provinceId}
              onChange={handleDistrictChange}
            >
              <option value="">Select District</option>

              {districts.map((district) => (
                <option key={district.id} value={district.id}>
                  {district.district_name}
                </option>
              ))}
            </select>

            <span className="select-arrow">▼</span>
          </div>
        </div>

        {/* Municipality Dropdown */}
        <div className="filter-group">
          <label htmlFor="municipality">Municipality</label>

          <div className="select-container">
            <select
              id="municipality"
              value={municipalityId}
              disabled={!districtId}
              onChange={handleMunicipalityChange}
            >
              <option value="">Select Municipality</option>

              {municipalities.map((municipality) => (
                <option
                  key={municipality.id}
                  value={municipality.id}
                >
                  {municipality.municipality_name}
                  {" ("}
                  {municipality.municipality_type}
                  {")"}
                </option>
              ))}
            </select>

            <span className="select-arrow">▼</span>
          </div>
        </div>

      </div>

      {loading && <p>Loading location data...</p>}

      {error && (
        <p style={{ color: "red" }}>{error}</p>
      )}

      {selectedMunicipality && (
        <p>
          <strong>Selected:</strong>{" "}
          {selectedMunicipality.municipality_name}
        </p>
      )}
    </div>
  );
}

export default LocationExplorer;
