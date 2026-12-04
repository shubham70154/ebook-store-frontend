import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand">
        E-Book Store
      </Link>

      <nav>
        <Link to="/">Books</Link>

        {isAuthenticated ? (
          <>
            {user?.roles?.includes("CUSTOMER") && (
              <>
                <Link to="/cart">Cart</Link>
                <Link to="/orders">My Orders</Link>
              </>
            )}

            {user?.roles?.includes("ADMIN") && (
              <Link to="/admin/books">Manage Books</Link>
            )}

            <span className="navbar-username">{user?.username}</span>

            <button className="logout-button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
