import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

import API from "../services/api";

function Profile() {
  const [bookings, setBookings] = useState([]);

  const [email, setEmail] = useState("");

  // FETCH BOOKINGS

  const fetchBookings = async () => {
    try {
      const response = await API.get("/bookings/my");
      setBookings(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  // GET EMAIL FROM TOKEN

  useEffect(() => {
    fetchBookings();

    // const token = localStorage.getItem("token");
    // if (token) {
    //   const payload = JSON.parse(atob(token.split(".")[1]));
    //   setEmail(payload.sub);
    // }
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setEmail(payload.sub);
        console.log(payload);
      } catch (error) {
        console.log("Invalid token");
      }
    }
  }, []);

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <div className="card shadow p-4">
          <h2 className="dashboard-title mb-4">User Profile</h2>

          <h5>Email: {email}</h5>

          <hr />

          <div className="row">
            <div className="col-md-6">
              <div className="stats-card stats-blue">
                <h3>{bookings.length}</h3>

                <h5>Total Bookings</h5>
              </div>
            </div>

            <div className="col-md-6">
              <div className="stats-card stats-green">
                <h3>{bookings.length}</h3>

                <h5>Active Bookings</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
