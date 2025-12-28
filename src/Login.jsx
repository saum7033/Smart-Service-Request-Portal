import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css'; // We'll create this CSS file

function Login() {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('REQUESTER');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const user = await response.json();
        console.log('Logged in user:', user);
        localStorage.setItem('user', JSON.stringify(user));
        window.dispatchEvent(new Event('userChange'));
        // Redirect based on role
        if (user.role === 'ADMIN') {
          navigate('/admin/dashboard');
        } else if (user.role === 'REQUESTER') {
          navigate('/requester/profile');
        } else if (user.role === 'TECHNICIAN') {
          navigate('/admin/dashboard'); // Placeholder
        }
      } else {
        setError('Invalid username or password');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password, email, role }),
      });

      if (response.ok) {
        setMessage('User registered successfully. Please login.');
        setMode('login');
      } else {
        const errorMsg = await response.text();
        setError(errorMsg);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setMessage('Password reset. Check your email for new password.');
      } else {
        const errorMsg = await response.text();
        setError(errorMsg);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  const renderForm = () => {
    if (mode === 'login') {
      return (
        <form className="login-form" onSubmit={handleLogin}>
          <h2>Login</h2>
          {error && <p className="error">{error}</p>}
          {message && <p className="message">{message}</p>}
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit">Login</button>
          <p>
            <a href="#" onClick={() => setMode('signup')}>Sign Up</a> | 
            <a href="#" onClick={() => setMode('forgot')}>Forgot Password</a>
          </p>
        </form>
      );
    } else if (mode === 'signup') {
      return (
        <form className="login-form" onSubmit={handleSignup}>
          <h2>Sign Up</h2>
          {error && <p className="error">{error}</p>}
          {message && <p className="message">{message}</p>}
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="role">Role:</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="REQUESTER">Requester</option>
              <option value="TECHNICIAN">Technician</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
          <button type="submit">Sign Up</button>
          <p>
            <a href="#" onClick={() => setMode('login')}>Back to Login</a>
          </p>
        </form>
      );
    } else if (mode === 'forgot') {
      return (
        <form className="login-form" onSubmit={handleForgotPassword}>
          <h2>Forgot Password</h2>
          {error && <p className="error">{error}</p>}
          {message && <p className="message">{message}</p>}
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit">Reset Password</button>
          <p>
            <a href="#" onClick={() => setMode('login')}>Back to Login</a>
          </p>
        </form>
      );
    }
  };

  return (
    <div className="login-container">
      {renderForm()}
    </div>
  );
}

export default Login;