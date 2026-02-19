import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ngoDonations.css";

function Viewdonations() {

  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("");

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:3001/donation/all",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setDonations(response.data);
      setLoading(false);

    } catch (err) {
      console.log(err.response?.data || err.message);
      setLoading(false);
    }
  };

  const handleAccept = async (id) => {

    const confirmAccept = window.confirm(
      "Are you sure you want to accept this donation?"
    );

    if (!confirmAccept) return;

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:3001/donation/accept/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("Donation Accepted ❤️");
      fetchDonations(); 

    } catch (err) {
      console.log(err.message);
      alert("Failed to accept donation");
    }
  };

  if (loading) return <h2 className="loading">Loading donations...</h2>;

  // Filter donations based on city search
  const filteredDonations = donations.filter((item) =>
    item.address.toLowerCase().includes(city.toLowerCase())
  );

  return (
    <div className="ngo-container">
      <h2>Available Donations</h2>

      {/* 🔍 SEARCH BOX */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="city-input"
        />
      </div>

      {filteredDonations.length === 0 ? (
        <p className="no-data">No donations found</p>
      ) : (
        <div className="ngo-grid">
          {filteredDonations.map((item) => (
            <div key={item._id} className="ngo-card">

              <img
                src={`http://localhost:3001/uploads/${item.image}`}
                alt="food"
                className="ngo-image"
              />

              <h3>{item.foodName}</h3>
              <p><strong>Quantity:</strong> {item.quantity}</p>
              <p><strong>Address:</strong> {item.address}</p>
              <p>
                <strong>Cooked:</strong>{" "}
                {new Date(item.cookedTime).toLocaleString()}
              </p>

              <div className="donor-info">
                <p><strong>Donor:</strong> {item.donor?.name}</p>
                <p><strong>Phone:</strong> {item.donor?.phone}</p>
              </div>

              <button
                className="accept-btn"
                onClick={() => handleAccept(item._id)}
              >
                Accept Donation
              </button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Viewdonations;
