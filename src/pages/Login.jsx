import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validatePassword, validateUsername } from "../utils/authValidation";
import { getApiErrorMessage } from "../utils/apiErrors";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const errors = {
      username: validateUsername(username),
      password: validatePassword(password),
    };
    setFieldErrors(errors);
    if (Object.values(errors).some(Boolean)) return;

    try {
      const loggedInUser = await login(username, password);

      // Redirect based on user role.
      if (loggedInUser.roles.includes("ADMIN")) {
        navigate("/admin/books");
      } else {
        navigate("/books");
      }
    } catch (error) {
      if (error?.response?.status === 401) {
        setError("Invalid username or password");
      } else {
        setError(
          getApiErrorMessage(error, "Unable to login. Please try again."),
        );
      }
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h2>Login to your account</h2>
        <p></p>

        {error && <div className="error-message">{error}</div>}

        <label htmlFor="login-username">Username</label>

        <input
          id="login-username"
          type="text"
          value={username}
          onChange={(event) => {
            setUsername(event.target.value);
            setFieldErrors((current) => ({ ...current, username: "" }));
          }}
          placeholder="Enter username"
          required
          aria-invalid={!!fieldErrors.username}
          aria-describedby={fieldErrors.username ? "login-username-error" : undefined}
        />
        {fieldErrors.username && (
          <div id="login-username-error" className="error-message" role="alert">
            {fieldErrors.username}
          </div>
        )}

        <label htmlFor="login-password">Password</label>

        <input
          id="login-password"
          type="password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setFieldErrors((current) => ({ ...current, password: "" }));
          }}
          placeholder="Enter password"
          required
          aria-invalid={!!fieldErrors.password}
          aria-describedby={fieldErrors.password ? "login-password-error" : undefined}
        />
        {fieldErrors.password && (
          <div id="login-password-error" className="error-message" role="alert">
            {fieldErrors.password}
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="auth-footer">
          Don't have an account? <Link to="/register">Register here</Link>
        </div>
      </form>
    </div>
  );
}

export default Login;
