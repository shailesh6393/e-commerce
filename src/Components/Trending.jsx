import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const trendingData = [
  {
    id: 1,
    title: "iPhone 15 Pro Max",
    price: 149999,
    image: "https://m.media-amazon.com/images/I/81SigpJN1KL._SX679_.jpg"
  },
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra",
    price: 129999,
    image: "https://m.media-amazon.com/images/I/81cHpJNr07L._SX679_.jpg"
  },
  {
    id: 3,
    title: "Sony WH-1000XM5 Headphones",
    price: 29999,
    image: "https://m.media-amazon.com/images/I/71zfpkr4bYL._SY450_.jpg"
  },
  {
    id: 4,
    title: "MacBook Air M3",
    price: 124999,
    image: "https://m.media-amazon.com/images/I/41PlpJ2I5bL._SY445_SX342_QL70_FMwebp_.jpg"
  },
];

const Trending = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">🔥 Trending Products</h2>
      <div className="row">
        {trendingData.map((item) => (
          <div key={item.id} className="col-md-3 mb-4">
            <div className="card h-100 shadow">
              <img src={item.image} className="card-img-top" alt={item.title} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{item.title}</h5>
                <p className="card-text">Price: ₹{item.price.toLocaleString()}</p>
                <button className="btn btn-primary mt-auto">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trending;
