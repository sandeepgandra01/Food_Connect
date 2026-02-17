import React, { useEffect, useState } from "react";
import axios from "axios";
import "./getDonations.css";

function GetDonations() {

  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:3001/donation/my-donations",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setDonations(response.data.donations);
      setLoading(false);

    } catch (err) {
      console.log(err.response?.data || err.message);
      setLoading(false);
    }
  };

  if (loading) return <h2 className="loading">Loading donations...</h2>;

  return (
    <div className="donations-container">
      <h2>My Donations</h2>

      {donations.length === 0 ? (
        <p className="no-data">No donations yet.</p>
      ) : (
        <div className="donations-grid">
          {donations.map((item) => (
            <div key={item._id} className="donation-card">

              <img
                src={`http://localhost:3001/uploads/${item.image}`}
                alt="food"
                className="donation-image"
              />

              <h3>{item.foodName}</h3>
              <p><strong>Quantity:</strong> {item.quantity}</p>
              <p><strong>Address:</strong> {item.address}</p>
              <p><strong>Cooked Time:</strong> {new Date(item.cookedTime).toLocaleString()}</p>

              <span className={`status ${item.status}`}>
                {item.status}
              </span>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GetDonations;
