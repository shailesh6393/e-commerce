import React, { useReducer } from 'react';
import { Routes, Route } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import Header from './Components/Header';
import Trending from './Components/Trending';
import Contact from './Components/Contact';
import Register from './Components/Register';
import About from './Components/About';

// 🔹 Initial State
const init = {
  cart: 0,
  cartItems: []
};

// 🔹 Reducer
const reducer = (state, action) => {
  switch (action.type) {
    case 'addToCart':
      return {
        ...state,
        cart: state.cart + action.payload.price,
        cartItems: [...state.cartItems, action.payload]
      };
    default:
      return state;
  }
};

function App() {
  const [state, dispatch] = useReducer(reducer, init);

  return (
    <>
      <Header state={state} dispatch={dispatch} />

      <Routes>
        <Route path="/trending" element={<Trending />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
      </Routes>

      {/* 🔹 Carousel */}
      <div id="carouselExampleDark" className="carousel carousel-dark slide">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://i.pinimg.com/736x/d8/ed/43/d8ed4303cbdaf645c3edf0cfbdca9066.jpg"
              className="d-block w-100"
              alt="slide"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://i.pinimg.com/736x/42/31/81/4231817b2302e92cb8cd35a76c634db8.jpg"
              className="d-block w-100"
              alt="slide"
            />
          </div>
        </div>
      </div>

      {/* 🔹 Items */}
      <div className="container my-5">
        <div className="row g-4">
          {[
            { name: 'Item 1', price: 500 },
            { name: 'Item 2', price: 600 },
            { name: 'Item 3', price: 700 },
            { name: 'Item 4', price: 800 }
          ].map((item, index) => (
            <div className="col-md-3" key={index}>
              <div className="card text-center p-3">
                <h5>{item.name}</h5>
                <p>₹{item.price}</p>
                <button
                  className="btn btn-success"
                  onClick={() =>
                    dispatch({
                      type: 'addToCart',
                      payload: item
                    })
                  }
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
