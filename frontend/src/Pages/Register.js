import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Style.css";
import { register } from "../api/auth";
import { setAuth } from "../utils/auth";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  // Get selected role from localStorage
  const selectedRole = localStorage.getItem('selectedRole') || 'mechanic';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!fullName || !email || !password) {
      setError("All fields are required");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      setLoading(false);
      return;
    }

    try {
      const result = await register(fullName, email, password, selectedRole);
      if (result.success) {
        // Clear selected role from localStorage
        localStorage.removeItem('selectedRole');
        setAuth(result.data.token, result.data.user);
        // Navigate based on role
        if (result.data.user.role === 'admin') {
          navigate('/admin-dashboard');
        } else {
          navigate('/mechanic-dashboard');
        }
      } else {
        setError(result.error || "Registration failed");
      }
    } catch (error) {
      setError("An error occurred. Please try again.");
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="RegisterPage">
      <div className="RegisterCard">
        <h2 className="PanelTitle">Create an account</h2>
        <p className="PanelSub">Join us and get started!</p>
        {selectedRole && (
          <p style={{ 
            fontSize: '12px', 
            marginBottom: '10px', 
            padding: '8px', 
            background: selectedRole === 'admin' ? '#e3f2fd' : '#fff3e0',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            Registering as: <strong style={{ textTransform: 'uppercase' }}>{selectedRole}</strong>
          </p>
        )}
        {error && <p style={{ color: 'red', fontSize: '12px', marginBottom: '10px' }}>{error}</p>}

        <form className="RegisterForm" onSubmit={handleSubmit}>
          <label className="Field">
            <span className="FieldLabel">Full Name</span>
            <input
              className="TextInput"
              type="text"
              placeholder="Enter your name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </label>

          <label className="Field">
            <span className="FieldLabel">Email</span>
            <input
              className="TextInput"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="Field">
            <span className="FieldLabel">Password</span>
            <input
              className="TextInput"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />
          </label>
          <div className="FormRow">
            <a>Must be at least 8 characters</a>
          </div>

          <button className="Primary" type="submit" disabled={loading}>
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        <p className="BottomText">
          Already have an account?{" "}
          <Link className="HighlightLink" to="/login">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;

