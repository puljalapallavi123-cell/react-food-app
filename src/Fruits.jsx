import React from "react";
import "./Fruits.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Fruits() {

  const dispatch = useDispatch();

  const fruits = [
    {
      id: 101,
      name: "Apple",
      price: 120,
      quantity: "1 kg",
      details: "Fresh and crunchy apples",
      image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500"
    },
    {
      id: 102,
      name: "Banana",
      price: 50,
      quantity: "1 dozen",
      details: "Fresh and sweet bananas",
      image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500"
    },
    {
      id: 103,
      name: "Orange",
      price: 80,
      quantity: "1 kg",
      details: "Juicy and vitamin C rich oranges",
      image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=500"
    },
    {
      id: 104,
      name: "Mango",
      price: 100,
      quantity: "1 kg",
      details: "Sweet and delicious mangoes",
      image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=500"
    },
    {
      id: 105,
      name: "Grapes",
      price: 90,
      quantity: "500 g",
      details: "Fresh and juicy grapes",
      image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=500"
    },
    {
      id: 106,
      name: "Watermelon",
      price: 40,
      quantity: "1 kg",
      details: "Fresh and refreshing watermelon",
      image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=500"
    },
    {
      id: 107,
      name: "Pineapple",
      price: 60,
      quantity: "1 piece",
      details: "Sweet and tangy pineapple",
      image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=500"
    },
    {
      id: 108,
      name: "Papaya",
      price: 45,
      quantity: "1 kg",
      details: "Fresh and naturally sweet papaya",
      image: "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=500"
    },
    {
      id: 109,
      name: "Pomegranate",
      price: 150,
      quantity: "1 kg",
      details: "Fresh and juicy pomegranate",
      image: "https://images.unsplash.com/photo-1541344999736-83eca272f6fc?w=500"
    },
    {
      id: 110,
      name: "Strawberry",
      price: 120,
      quantity: "250 g",
      details: "Sweet and fresh strawberries",
      image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500"
    },
    {
      id: 111,
      name: "Guava",
      price: 60,
      quantity: "1 kg",
      details: "Fresh and crunchy guavas",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Guava-Fruit.jpg"
    },
    {
      id: 112,
      name: "Kiwi",
      price: 40,
      quantity: "2 pieces",
      details: "Fresh and nutritious kiwi",
      image: "https://images.unsplash.com/photo-1585059895524-72359e06133a?w=500"
    },
    {
      id: 113,
      name: "Dragon Fruit",
      price: 90,
      quantity: "1 piece",
      details: "Fresh and exotic dragon fruit",
      image: "https://images.unsplash.com/photo-1527325678964-54921661f888?w=500"
    },
    {
      id: 114,
      name: "Muskmelon",
      price: 50,
      quantity: "1 kg",
      details: "Sweet and refreshing muskmelon",
      image: "https://images.unsplash.com/photo-1571575173700-afb9492e6a50?w=500"
    },
    {
      id: 115,
      name: "Pear",
      price: 100,
      quantity: "1 kg",
      details: "Fresh and juicy pears",
      image: "https://images.unsplash.com/photo-1514756331096-242fdeb70d4a?w=500"
    },
    {
      id: 116,
      name: "Chikoo",
      price: 60,
      quantity: "500 g",
      details: "Naturally sweet chikoo",
      image: "https://images.pexels.com/photos/5945755/pexels-photo-5945755.jpeg"
    },
    {
      id: 117,
      name: "Lemon",
      price: 40,
      quantity: "500 g",
      details: "Fresh and juicy lemons",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lemon_2026.jpg"
    },
    {
      id: 118,
      name: "Coconut",
      price: 35,
      quantity: "1 piece",
      details: "Fresh and tender coconut",
      image: "https://images.unsplash.com/photo-1580984969071-a8da5656c2fb?w=500"
    },
    {
      id: 119,
      name: "Cherry",
      price: 150,
      quantity: "250 g",
      details: "Fresh and sweet cherries",
      image: "https://images.unsplash.com/photo-1528821128474-27f963b062bf?w=500"
    },
    {
      id: 120,
      name: "Avocado",
      price: 80,
      quantity: "1 piece",
      details: "Fresh and creamy avocado",
      image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500"
    }
  ];

  function handleAddToCart(item) {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
  }

  return (
    <div className="fruits-container">

      <ToastContainer position="top-center" autoClose={2000} />

      <div className="fruits-heading">
        <h1>Fresh Fruits</h1>
        <p>Enjoy fresh, juicy and delicious fruits every day.</p>
      </div>

      <div className="fruits-grid">

        {fruits.map((item) => (
          <div className="fruits-card" key={item.id}>

            <div className="fruits-image">
              <img
                src={item.image}
                alt={item.name}
                onError={(e) => {
                  e.target.src =
                    "https://placehold.co/500x350?text=Image+Not+Available";
                }}
              />

              
            </div>

            <div className="fruits-details">
              <h3>{item.name}</h3>

              <p>{item.details}</p>

              <span className="fruits-quantity">
                {item.quantity}
              </span>

              <div className="fruits-footer">
                <h3>₹{item.price}</h3>

                <button onClick={() => handleAddToCart(item)}>
                  Add to Cart
                </button>
              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Fruits;