import React from 'react';

const Contact = () => {
  return (
    <div className="container my-5">
      <h2 className="mb-4 text-center">📞 Contact Us</h2>
      <form className="w-75 mx-auto">
        <div className="mb-3">
          <label className="form-label">Name:</label>
          <input type="text" className="form-control" placeholder="Enter your name" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Email:</label>
          <input type="email" className="form-control" placeholder="Enter your email" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Message:</label>
          <textarea className="form-control" rows="4" placeholder="Your message..." required></textarea>
        </div>
        <button type="submit" className="btn btn-success">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
