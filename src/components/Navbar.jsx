// import { useNavigate } from "react-router-dom";

// function Navbar() {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("token");

//     navigate("/");
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark navbar-custom">
//       <div className="container">
//         <span className="navbar-brand fw-bold">Smart Parking System</span>

//         <button className="btn btn-light" onClick={handleLogout}>
//           Logout
//         </button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");

    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom">
      <div className="container">
        <span className="navbar-brand fw-bold">Smart Parking System</span>

        <div>
          <Link to="/home" className="btn btn-light me-2">
            Home
          </Link>

          <Link to="/bookings" className="btn btn-warning me-2">
            My Bookings
          </Link>
          <Link to="/admin" className="btn btn-info me-2">
            Admin
          </Link>
          <Link to="/profile" className="btn btn-success me-2">
            Profile
          </Link>
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
