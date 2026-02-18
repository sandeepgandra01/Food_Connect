import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ngoDonations.css";

function Viewdonations() {

  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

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
      console.log(response.data)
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

  if (!confirmAccept) return; // stop if user clicks Cancel

  try {
    const token = localStorage.getItem("token");
    console.log(id)
    await axios.put(
      `http://localhost:3001/donation/accept/${id}`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    alert("Donation Accepted ❤️");
    fetchDonations(); // refresh list

    } catch (err) {
      console.log(err.message)
        alert("Failed to accept donation");
    }
    }



  if (loading) return <h2 className="loading">Loading donations...</h2>;

  return (
    <div className="ngo-container">
      <h2>Available Donations</h2>

      {donations.length === 0 ? (
        <p className="no-data">No donations available</p>
      ) : (
        <div className="ngo-grid">
          {donations.map((item) => (
            <div key={item._id} className="ngo-card">

              <img
                src={`http://localhost:3001/uploads/${item.image}`}
                alt="food"
                className="ngo-image"
              />

              <h3>{item.foodName}</h3>
              <p><strong>Quantity:</strong> {item.quantity}</p>
              <p><strong>Address:</strong> {item.address}</p>
              <p><strong>Cooked:</strong> {new Date(item.cookedTime).toLocaleString()}</p>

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
