 import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  useEffect(() => {
    fetch("https://location-selector.labs.crio.do/countries")
      .then((res) => res.json())
      .then((data) => setCountries(data))
      .catch((err) => console.log(err));
  }, []);
  useEffect(() => {
    if (!selectedCountry) return;

    fetch(
      `https://location-selector.labs.crio.do/country=${selectedCountry}/states`
    )
    .then((res) => res.json())
      .then((data) => {
        setStates(Array.isArray(data) ? data : []);
        setCities([]);
      setSelectedState("");
      setSelectedCity("");
      })
      .catch((err) => {
      console.log(err);
      setStates([]);
    });
}, [selectedCountry]);
  useEffect(() => {
    if (!selectedCountry || !selectedState) return;

    fetch(
      `https://location-selector.labs.crio.do/country=${selectedCountry}/state=${selectedState}/cities`
    )
    .then((res) => res.json())
      .then((data) => {
        setCities(Array.isArray(data) ? data : []);
      setSelectedCity("");
      })
      .catch((err) => {
      console.log(err);
      setCities([]);
    });
}, [selectedCountry, selectedState]);
   return (
    <div className="container">
      <h1>Select Location</h1>
       <select
        value={selectedCountry}
        onChange={(e) => setSelectedCountry(e.target.value)}
      >
        <option value="">Select Country</option>

        {countries.map((country) => (
          <option key={country} value={country}>
            {country}
          </option>
        ))}
      </select>

      <select
        value={selectedState}
        disabled={!selectedCountry}
        onChange={(e) => setSelectedState(e.target.value)}
      >
        <option value="">Select State</option>

        {states.map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}
      </select>

      <select
        value={selectedCity}
        disabled={!selectedState}
        onChange={(e) => setSelectedCity(e.target.value)}
      >
        <option value="">Select City</option>

        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>

      {selectedCountry && selectedState && selectedCity && (
        <h2>
          You selected {selectedCity}, {selectedState}, {selectedCountry}
        </h2>
      )}
    </div>
  );
}

export default App;