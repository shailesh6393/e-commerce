// src/Components/Profile.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const name = localStorage.getItem('shailesh');
    const mail = localStorage.getItem('@gmail.com');

    if (name && mail) {
      setUsername(name);
      setEmail(mail);
    } else {
      // agar login nahi hai toh redirect to register
      navigate('/register');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/register');
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">👤 User Profile</h2>
      <div className="card p-4 shadow w-75 mx-auto">
        <p><strong>Username:</strong> {username}</p>
        <p><strong>Email:</strong> {email}</p>
        <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default Profile;
