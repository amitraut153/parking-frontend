import { useState } from "react";

import Navbar from "../components/Navbar";

import API from "../services/api";

import { ToastContainer, toast } from "react-toastify";

function Admin() {
  const [formData, setFormData] = useState({
    slotNumber: "",

    vehicleType: "",
  });

  // HANDLE INPUT

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  // ADD SLOT

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/slots/add",

        formData
      );

      toast.success("Slot Added Successfully");

      setFormData({
        slotNumber: "",

        vehicleType: "",
      });
    } catch (err) {
      console.log(err);

      toast.error("Only ADMIN can add slots");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <div className="card shadow p-4">
          <h2 className="dashboard-title mb-4">Admin Panel</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Slot Number</label>

              <input
                type="text"
                name="slotNumber"
                value={formData.slotNumber}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label>Vehicle Type</label>

              <select
                name="vehicleType"
                value={formData.vehicleType}
                onChange={handleChange}
                className="form-control"
                required
              >
                <option value="">Select Vehicle</option>

                <option value="CAR">CAR</option>

                <option value="BIKE">BIKE</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Add Slot
            </button>
          </form>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}

export default Admin;
