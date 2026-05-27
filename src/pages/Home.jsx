import { useEffect, useState } from "react";

import API from "../services/api";

import Navbar from "../components/Navbar";

import Footer from "../components/Footer";
import { ToastContainer, toast } from "react-toastify";

function Home() {
  const [slots, setSlots] = useState([]);

  //   const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(true);

  // FETCH SLOTS

  const fetchSlots = async () => {
    try {
      const response = await API.get("/slots/all");

      setSlots(response.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBookSlot = async (slotId) => {
    try {
      await API.post(
        "/bookings/book",

        {
          slotId: slotId,
        }
      );

      //   setMessage("Slot Booked Successfully");
      toast.success("Slot Booked Successfully");

      fetchSlots();
    } catch (err) {
      console.log(err);

      toast.error("Booking Failed");
    }
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  // DASHBOARD STATS
  const availableCount = slots.filter(
    (slot) => slot.status === "AVAILABLE"
  ).length;

  const bookedCount = slots.filter((slot) => slot.status === "BOOKED").length;

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        {/* HERO SECTION */}
        <div className="hero-section shadow">
          <h1>Welcome to Smart Parking</h1>

          <p>
            Book parking slots easily and manage your bookings professionally.
          </p>
        </div>

        {/* ALERT */}
        {/* {message && <div className="alert alert-info">{message}</div>} */}

        {/* DASHBOARD STATS */}

        <div className="row mb-4">
          <div className="col-md-4">
            <div className="stats-card stats-blue">
              <h3>{slots.length}</h3>

              <h5>Total Slots</h5>
            </div>
          </div>

          <div className="col-md-4">
            <div className="stats-card stats-green">
              <h3>{availableCount}</h3>

              <h5>Available</h5>
            </div>
          </div>

          <div className="col-md-4">
            <div className="stats-card stats-red">
              <h3>{bookedCount}</h3>

              <h5>Booked</h5>
            </div>
          </div>
        </div>

        {/* TITLE */}

        <h2 className="dashboard-title mb-4">Parking Slots</h2>

        {/* LOADING */}

        {loading ? (
          <div className="text-center">
            <div className="spinner-border text-primary"></div>
          </div>
        ) : (
          <div className="row">
            {slots.length === 0 ? (
              <h4>No Slots Available</h4>
            ) : (
              slots.map((slot) => (
                <div className="col-md-4 mb-4" key={slot.id}>
                  <div className="card shadow slot-card">
                    <div className="card-body">
                      <h5>Slot: {slot.slotNumber}</h5>

                      <p>Vehicle: {slot.vehicleType}</p>

                      <span
                        className={
                          slot.status === "AVAILABLE"
                            ? "badge available-badge"
                            : "badge booked-badge"
                        }
                      >
                        {slot.status}
                      </span>

                      <br />

                      <button
                        className={
                          slot.status === "BOOKED"
                            ? "btn btn-secondary mt-3 w-100"
                            : "btn btn-primary mt-3 w-100"
                        }
                        disabled={slot.status === "BOOKED"}
                        onClick={() => handleBookSlot(slot.id)}
                      >
                        {slot.status === "BOOKED"
                          ? "Already Booked"
                          : "Book Slot"}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      <ToastContainer />
      <Footer />
    </div>
  );
}

export default Home;
