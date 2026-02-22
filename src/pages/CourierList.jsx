import React, { useEffect, useState } from "react";
import axios from "axios";

const CourierList = () => {
  const [couriers, setCouriers] = useState([]);

 const fetchCouriers = () => {
  const token = localStorage.getItem("access");

  axios
    .get("http://127.0.0.1:8000/couriers/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => setCouriers(res.data))
    .catch((err) => console.error(err));
}; 

  useEffect(() => {
    fetchCouriers();
  }, []);

 const token = localStorage.getItem("access");

const handleDelete = (id) => {
  axios
    .delete(`http://127.0.0.1:8000/couriers/${id}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(() => {
      alert("Deleted Successfully");
      fetchCouriers();
    })
    .catch(() => alert("Login Required"));
};

const handleUpdate = (id) => {
  axios
    .patch(
      `http://127.0.0.1:8000/couriers/${id}/`,
      { status: "Delivered" },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
    .then(() => {
      alert("Status Updated");
      fetchCouriers();
    })
    .catch(() => alert("Login Required"));
};

  return (
    <div style={{ padding: "20px" }}>
      <h2>Courier List</h2>

      {couriers.length === 0 ? (
        <p>No couriers found</p>
      ) : (
        <ul>
          {couriers.map((item) => (
            <li key={item.id}>
              <strong>{item.tracking_id}</strong> - {item.status}
              <button onClick={() => handleUpdate(item.id)}>
                Mark Delivered
              </button>
              <button onClick={() => handleDelete(item.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CourierList;