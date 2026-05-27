import { useEffect, useState } from "react";

import API from "../services/api";

import Navbar from "../components/Navbar";

function Bookings() {
  const [bookings, setBookings] = useState([]);

  const [message, setMessage] = useState("");

  // FETCH BOOKINGS

  const fetchBookings = async () => {
    try {
      const response = await API.get("/bookings/my");

      setBookings(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  // CANCEL BOOKING

  const handleCancelBooking = async (bookingId) => {
    try {
      const response = await API.delete(`/bookings/cancel/${bookingId}`);

      console.log(response.data);

      setMessage("Booking Cancelled Successfully");

      // REFRESH BOOKINGS

      fetchBookings();
    } catch (err) {
      console.log(err);

      setMessage("Cancellation Failed");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h2 className="dashboard-title mb-4">My Bookings</h2>

        {message && <div className="alert alert-info">{message}</div>}

        <div className="row">
          {bookings.length === 0 ? (
            <h5>No Bookings Found</h5>
          ) : (
            bookings.map((booking) => (
              <div className="col-md-4 mb-4" key={booking.id}>
                <div className="card shadow">
                  <div className="card-body">
                    <h5>Slot: {booking.parkingSlot.slotNumber}</h5>

                    <p>Vehicle: {booking.parkingSlot.vehicleType}</p>

                    <p>Booking Time: {booking.bookingTime}</p>

                    <button
                      className="btn btn-danger w-100"
                      onClick={() => handleCancelBooking(booking.id)}
                    >
                      Cancel Booking
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Bookings;
