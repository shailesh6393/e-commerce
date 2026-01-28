import React from 'react';

const About = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">📘 About Us</h2>

      <div className="row">
        <div className="col-md-6">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRncHNv5RhpwvhL38_hEZQ3gCVWwvVUuipyXQ&s"
            alt="Team"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <p>
            <strong>Welcome to Our Store!</strong> We are passionate about delivering the best quality products to our customers.
            Our mission is to create a smooth and enjoyable shopping experience with top-notch customer service.
          </p>
          <p>
            We believe in simplicity, speed, and satisfaction. Whether you're looking for the latest gadgets, fashion trends, or daily essentials, we've got you covered.
          </p>
          <p>
            <strong>Why Choose Us?</strong>
            <ul>
              <li>Fast Delivery</li>
              <li>Secure Payment</li>
              <li>24/7 Customer Support</li>
              <li>Handpicked Trending Products</li>
            </ul>
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
