import React, { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const collegesData = [
  { id: 1, name: "IIT Delhi", location: "Delhi", fees: 200000, rating: 4.8 },
  { id: 2, name: "NIT Trichy", location: "Tamil Nadu", fees: 150000, rating: 4.5 },
  { id: 3, name: "BHU", location: "Varanasi", fees: 80000, rating: 4.2 },
  { id: 4, name: "AKTU", location: "Lucknow", fees: 60000, rating: 3.8 },
  { id: 5, name: "DTU", location: "Delhi", fees: 120000, rating: 4.3 },
  { id: 6, name: "Jadavpur University", location: "Kolkata", fees: 30000, rating: 4.4 },
];

export default function App() {
  const [filters, setFilters] = useState({ location: "", minFees: "", rating: "" });

  const [query1, setQuery1] = useState("");
  const [query2, setQuery2] = useState("");

  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);

  const [selected, setSelected] = useState([]);
  const [error, setError] = useState("");

  const box1Ref = useRef();
  const box2Ref = useRef();

  // Filter list
  const filteredColleges = useMemo(() => {
    return collegesData.filter((c) => {
      return (
        (!filters.location ||
          c.location.toLowerCase().includes(filters.location.toLowerCase())) &&
        (!filters.minFees || c.fees >= Number(filters.minFees)) &&
        (!filters.rating || c.rating >= Number(filters.rating))
      );
    });
  }, [filters]);

  // Suggestions
  const getSuggestions = (query) => {
    if (!query) return [];
    return filteredColleges.filter((c) =>
      c.name.toLowerCase().includes(query.toLowerCase())
    );
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (!box1Ref.current?.contains(e.target)) setShow1(false);
      if (!box2Ref.current?.contains(e.target)) setShow2(false);
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  // Auto-clear comparison if inputs are empty
  useEffect(() => {
    if (!query1 || !query2) {
      setSelected([]);
      setError("");
    }
  }, [query1, query2]);

  // Compare logic
  const handleCompare = () => {
    setError("");

    if (query1.toLowerCase() === query2.toLowerCase()) {
      setSelected([]);
      return setError("Both colleges cannot be the same");
    }

    const c1 = collegesData.find(
      (c) => c.name.toLowerCase() === query1.toLowerCase()
    );
    const c2 = collegesData.find(
      (c) => c.name.toLowerCase() === query2.toLowerCase()
    );

    if (!c1 || !c2) {
      setSelected([]);
      return setError("Please select valid colleges from dropdown");
    }

    setSelected([c1, c2]);
  };

  return (
    <div className="container">
      <h1>🎓 College Explorer</h1>

      {/* Filters */}
      <div className="filters">
        <input
          placeholder="Location"
          onChange={(e) =>
            setFilters({ ...filters, location: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Min Fees"
          onChange={(e) =>
            setFilters({ ...filters, minFees: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Min Rating"
          onChange={(e) =>
            setFilters({ ...filters, rating: e.target.value })
          }
        />
      </div>

      {/* College List */}
      <div className="grid">
        {filteredColleges.map((c) => (
          <div key={c.id} className="card">
            <h3>{c.name}</h3>
            <p>📍 {c.location}</p>
            <p>💰 ₹{c.fees}</p>
            <p>⭐ {c.rating}</p>
          </div>
        ))}
      </div>

      {/* Compare Section */}
      <div className="compare-section">
        <h2>Compare Colleges</h2>

        <div className="compare-input">
          {/* Input 1 */}
          <div className="input-box" ref={box1Ref}>
            <input
              placeholder="College 1"
              value={query1}
              onChange={(e) => {
                setQuery1(e.target.value);
                setShow1(true);
              }}
              onFocus={() => setShow1(true)}
            />
            {show1 && (
              <div className="dropdown">
                {getSuggestions(query1).map((c) => (
                  <div
                    key={c.id}
                    onClick={() => {
                      setQuery1(c.name);
                      setShow1(false);
                    }}
                  >
                    {c.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Input 2 */}
          <div className="input-box" ref={box2Ref}>
            <input
              placeholder="College 2"
              value={query2}
              onChange={(e) => {
                setQuery2(e.target.value);
                setShow2(true);
              }}
              onFocus={() => setShow2(true)}
            />
            {show2 && (
              <div className="dropdown">
                {getSuggestions(query2).map((c) => (
                  <div
                    key={c.id}
                    onClick={() => {
                      setQuery2(c.name);
                      setShow2(false);
                    }}
                  >
                    {c.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button onClick={handleCompare}>Compare</button>
        </div>

        {/* Error */}
        {error && <p className="error">{error}</p>}
      </div>

      {/* Result */}
      {selected.length === 2 && (
        <div className="compare-cards">
          {selected.map((c) => (
            <div key={c.id} className="card highlight">
              <h3>{c.name}</h3>
              <p>📍 {c.location}</p>
              <p>💰 ₹{c.fees}</p>
              <p>⭐ {c.rating}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}