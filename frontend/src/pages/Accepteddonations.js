import React, { useEffect, useState } from "react";
import axios from "axios";
import "./accepted.css";

function Accepteddonations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAccepted();
  }, []);

  const fetchAccepted = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3001/donation/accepted",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setDonations(res.data);
      setLoading(false);

    } catch (err) {
      console.log(err.message);
      setLoading(false);
    }
  };

  if (loading) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="accepted-container">
      <h2>Accepted Donations</h2>

      {donations.length === 0 ? (
        <p className="no-data">No accepted donations</p>
      ) : (
        <div className="accepted-grid">
          {donations.map((item) => (
            <div key={item._id} className="accepted-card">

              <h3>{item.foodName}</h3>
              <p><strong>Quantity:</strong> {item.quantity}</p>
              <p><strong>Address:</strong> {item.address}</p>
              <p>
                <strong>Accepted At:</strong>{" "}
                {new Date(item.acceptedAt).toLocaleString()}
              </p>

              <div className="donor-info">
                <p><strong>Donor:</strong> {item.donor?.name}</p>
                <p><strong>Phone:</strong> {item.donor?.phone}</p>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Accepteddonations;
