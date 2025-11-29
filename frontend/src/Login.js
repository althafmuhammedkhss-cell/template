import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      axios.get('http://localhost:8000/api/auth/profile/').then((r) => setProfile(r.data)).catch(() => {
        localStorage.removeItem('access_token');
      });
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await axios.post('http://localhost:8000/api/auth/login/', { username, password });
      // response should contain access and refresh tokens
      const { access } = response.data;
      localStorage.setItem('access_token', access);
      axios.defaults.headers.common['Authorization'] = `Bearer ${access}`;
      // Get profile after successful login
      const profileResp = await axios.get('http://localhost:8000/api/auth/profile/');
      setProfile(profileResp.data);
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    delete axios.defaults.headers.common['Authorization'];
    setProfile(null);
    setUsername('');
    setPassword('');
  };

  return (
    <div style={{width: '320px', padding: '24px', border: '1px solid #ddd', borderRadius: '8px'}}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{marginBottom: '12px'}}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{width:'100%', padding: '8px', boxSizing:'border-box'}}
          />
        </div>
        <div style={{marginBottom: '12px'}}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{width:'100%', padding: '8px', boxSizing:'border-box'}}
          />
        </div>
          {error && <div style={{color:'red', marginBottom:'12px'}}>{error}</div>}
          <button type="submit" style={{width:'100%', padding:'10px'}}>Login</button>
        </form>
        {profile && (
          <div style={{marginTop:'12px'}}>
            <h3>Welcome {profile.username}</h3>
            <p>{profile.email}</p>
            <button onClick={handleLogout} style={{padding:'8px'}}>Logout</button>
          </div>
        )}
      </form>
    </div>
  );
}

export default Login;
