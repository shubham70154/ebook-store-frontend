import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";
import { validatePassword, validateUsername } from "../utils/authValidation";
import { getApiErrorMessage } from "../utils/apiErrors";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const navigate = useNavigate();

  const handleRegistrationFieldChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
    setFieldErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleRegistrationSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const emailInput = event.currentTarget.elements.email;
    const errors = {
      username: validateUsername(formData.username),
      email: !formData.email
        ? "Enter an email address."
        : emailInput.validity.typeMismatch
          ? "Enter a valid email address."
          : "",
      password:
        validatePassword(formData.password) ||
        (formData.password.length < 8
          ? "Password must be at least 8 characters."
          : ""),
    };
    setFieldErrors(errors);
    if (Object.values(errors).some(Boolean)) return;

    try {
      setLoading(true);

      await registerUser(formData);

      setSuccess("Registration successful! Please login.");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (error) {
      setError(
        getApiErrorMessage(
          error,
          "Registration failed. Please try again.",
          ["username", "email"],
        ),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleRegistrationSubmit} noValidate>
        <h2>Create Account</h2>

        {error && <div className="error-message">{error}</div>}

        {success && <div className="success-message">{success}</div>}

        <label htmlFor="register-username">Username</label>

        <input
          id="register-username"
          type="text"
          name="username"
          value={formData.username}
          onChange={handleRegistrationFieldChange}
          placeholder="Enter username"
          required
          aria-invalid={!!fieldErrors.username}
          aria-describedby={fieldErrors.username ? "register-username-error" : undefined}
        />
        {fieldErrors.username && (
          <div id="register-username-error" className="error-message" role="alert">
            {fieldErrors.username}
          </div>
        )}

        <label htmlFor="register-email">Email</label>

        <input
          id="register-email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleRegistrationFieldChange}
          placeholder="Enter email"
          required
          aria-invalid={!!fieldErrors.email}
          aria-describedby={fieldErrors.email ? "register-email-error" : undefined}
        />
        {fieldErrors.email && (
          <div id="register-email-error" className="error-message" role="alert">
            {fieldErrors.email}
          </div>
        )}

        <label htmlFor="register-password">Password</label>

        <input
          id="register-password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleRegistrationFieldChange}
          placeholder="Enter password"
          minLength="8"
          required
          aria-invalid={!!fieldErrors.password}
          aria-describedby={fieldErrors.password ? "register-password-error" : undefined}
        />
        {fieldErrors.password && (
          <div id="register-password-error" className="error-message" role="alert">
            {fieldErrors.password}
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </form>
    </div>
  );
}

export default Register;
