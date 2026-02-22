import React, { useState } from "react";
import axios from "axios";

const TrackCourier = () => {
  const [trackingId, setTrackingId] = useState("");
  const [result, setResult] = useState(null);

  const handleSearch = () => {
    axios
      .get(`http://127.0.0.1:8000/couriers/?tracking_id=${trackingId}`)
      .then((res) => {
        if (res.data.length > 0) {
          setResult(res.data[0]);
        } else {
          setResult("Not Found");
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Track Courier</h2>

      <input
        type="text"
        placeholder="Enter Tracking ID"
        value={trackingId}
        onChange={(e) => setTrackingId(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {result && result !== "Not Found" && (
        <div>
          <p><strong>Status:</strong> {result.status}</p>
          <p><strong>From:</strong> {result.source}</p>
          <p><strong>To:</strong> {result.destination}</p>
        </div>
      )}

      {result === "Not Found" && <p>Courier Not Found</p>}
    </div>
  );
};

export default TrackCourier;