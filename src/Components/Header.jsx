import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';

function Header({ state }) {
  return (
    <>
      {/* 🔹 Navbar */}
      <nav
        className="navbar navbar-expand-lg fixed-top bg-white shadow-sm"
      >
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold text-primary" to="/">
            E-Commerce
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-3">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/trending">Trending</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/register">Register</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
            </ul>

            {/* 🔹 Cart Button */}
            <button
              className="btn btn-primary position-relative"
              data-bs-toggle="offcanvas"
              data-bs-target="#cartCanvas"
            >
              <FontAwesomeIcon icon={faCartShopping} />
              <span className="position-absolute top-0 start-100 translate-middle badge bg-danger">
                {state.cartItems.length}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div style={{ height: '70px' }}></div>

      {/* 🔹 Offcanvas Cart */}
      <div
        className="offcanvas offcanvas-end"
        id="cartCanvas"
      >
        <div className="offcanvas-header">
          <h5>Your Cart</h5>
          <button className="btn-close" data-bs-dismiss="offcanvas"></button>
        </div>

        <div className="offcanvas-body">
          {state.cartItems.length > 0 ? (
            <ul className="list-group">
              {state.cartItems.map((item, index) => (
                <li
                  key={index}
                  className="list-group-item d-flex justify-content-between"
                >
                  {item.name}
                  <span>₹{item.price}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center">Cart is empty</p>
          )}
        </div>

        <div className="p-3 border-top text-center fw-bold">
          Total: ₹{state.cart}
        </div>
      </div>
    </>
  );
}

export default Header;
