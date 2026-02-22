import React, { useEffect, useState } from "react";
import axios from "axios";
import "./getDonations.css";

function GetDonations() {

  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {

      const response = await axios.get(
        "http://localhost:3001/donation/my-donations",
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

  const handleDelete = async (id) => {
  if (!window.confirm("Delete this donation?")) return;

  try {
    await axios.delete(
      `http://localhost:3001/donation/delete/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    fetchDonations(); 
  } catch (err) {
    alert(err.response?.data?.message || "Error deleting");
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

              <div className="donation-actions">
              <span className={`status ${item.status}`}>
                {item.status === "available" ? (<p className="action-btn pending">Pending</p>): item.status}
              </span>
              {item.status === "available" ? (
                <button className="action-btn delete" onClick={() => handleDelete(item._id)}> Delete 
                </button> ) : null
                 }
                </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GetDonations;
