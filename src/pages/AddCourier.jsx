import React, { useState } from "react";
import axios from "axios";

const AddCourier = () => {
  const [formData, setFormData] = useState({
    tracking_id: "",
    sender_name: "",
    receiver_name: "",
    source: "",
    destination: "",
    status: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://127.0.0.1:8000/couriers/", formData)
      .then(() => {
        alert("Courier Added Successfully!");
        setFormData({
          tracking_id: "",
          sender_name: "",
          receiver_name: "",
          source: "",
          destination: "",
          status: "",
        });
      })
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Courier</h2>

      <form onSubmit={handleSubmit}>
        <input name="tracking_id" placeholder="Tracking ID" value={formData.tracking_id} onChange={handleChange} /><br /><br />
        <input name="sender_name" placeholder="Sender Name" value={formData.sender_name} onChange={handleChange} /><br /><br />
        <input name="receiver_name" placeholder="Receiver Name" value={formData.receiver_name} onChange={handleChange} /><br /><br />
        <input name="source" placeholder="Source" value={formData.source} onChange={handleChange} /><br /><br />
        <input name="destination" placeholder="Destination" value={formData.destination} onChange={handleChange} /><br /><br />
        <input name="status" placeholder="Status" value={formData.status} onChange={handleChange} /><br /><br />

        <button type="submit">Add Courier</button>
      </form>
    </div>
  );
};

export default AddCourier;