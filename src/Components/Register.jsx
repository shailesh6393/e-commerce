import React, { useRef, useState } from 'react';
import Trending from './Trending';

const Register = () => {
  const username = useRef();
  const email = useRef();
  const password = useRef();
  const [isRegistered, setIsRegistered] = useState(
    localStorage.getItem("registeredEmail") && localStorage.getItem("registeredPassword")
  );

  const handleRegister = (e) => {
    e.preventDefault(); 

  
    localStorage.setItem("shailesh", username.current.value);
    localStorage.setItem("@gmail.com", email.current.value);
    localStorage.setItem("123456", password.current.value);
    setIsRegistered(true);
  };

  return (
    <div className="container my-5">
      {isRegistered ? (
        // <div className="text-center">
        //   <h2 className="text-success">🎉 Registered Successfully!</h2>
        //   <p>You can now login with your credentials.</p>
        // </div>
        
        <Trending/>

      ) : (
        <>
          <h2 className="text-center mb-4">📝 Create an Account</h2>
          <form className="w-75 mx-auto" onSubmit={handleRegister}>
            <div className="mb-3">
              <label className="form-label">Username:</label>
              <input type="text" ref={username} className="form-control" placeholder="Choose a username" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email:</label>
              <input type="email" ref={email} className="form-control" placeholder="Your email address" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Password:</label>
              <input type="password" ref={password} className="form-control" placeholder="Create password" required />
            </div>
            <button type="submit" className="btn btn-primary">Register</button>
          </form>
        </>
      )}
    </div>
  );
};

export default Register;
