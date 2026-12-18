
import React from "react";
import "./Snacks.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const snacksItems = [
  {
    id: 301,
    name: "Potato Chips",
    price: 20,
    quantity: "100 g",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Potato-Chips.jpg"
  },
  {
    id: 302,
    name: "Popcorn",
    price: 30,
    quantity: "100 g",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Popcorn.jpg"
  },
  {
    id: 303,
    name: "Salted Peanuts",
    price: 25,
    quantity: "100 g",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Peanuts.jpg"
  },
  {
    id: 304,
    name: "Biscuits",
    price: 20,
    quantity: "1 pack",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Biscuits.jpg"
  },
  {
    id: 307,
    name: "Banana Chips",
    price: 35,
    quantity: "100 g",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Banana_chips.jpg"
  },
  {
    id: 309,
    name: "Gulab Jamun",
    price: 40,
    quantity: "2 pieces",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gulab_jamun.jpg"
  },
  {
    id: 311,
    name: "Rasgulla",
    price: 50,
    quantity: "2 pieces",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rasgulla.jpg"
  },
  {
    id: 312,
    name: "Jalebi",
    price: 40,
    quantity: "100 g",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Jalebi.jpg"
  },
  {
    id: 313,
    name: "Laddu",
    price: 50,
    quantity: "2 pieces",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Laddu.jpg"
  },
  {
    id: 314,
    name: "Mysore Pak",
    price: 60,
    quantity: "100 g",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mysore_pak.jpg"
  },
  {
    id: 316,
    name: "Dairy Milk Chocolate",
    price: 40,
    quantity: "1 bar",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cadbury_Dairy_Milk.jpg"
  },
  {
    id: 317,
    name: "KitKat",
    price: 30,
    quantity: "1 pack",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/KitKat.jpg"
  },
  {
    id: 319,
    name: "Dark Chocolate",
    price: 80,
    quantity: "1 bar",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dark_chocolate.jpg"
  },
  {
    id: 320,
    name: "Chocolate Cookies",
    price: 50,
    quantity: "1 pack",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chocolate_chip_cookies.jpg"
  }
];

function Snacks() {
  const dispatch = useDispatch();

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(item.name + " added to cart!");
  };

  return (
    <div className="snacks-page">

      <div className="snacks-header">
        <h1>Snacks, Sweets & Chocolates</h1>
        <p>Your favourite treats, all in one place!</p>
      </div>

      <div className="snacks-grid">

        {snacksItems.map((item) => (
          <div className="snacks-card" key={item.id}>

            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src =
                  "https://placehold.co/400x300?text=Image+Not+Available";
              }}
            />

            <div className="snacks-details">
              <h3>{item.name}</h3>
              <p>{item.quantity}</p>
              <h4>₹{item.price}</h4>

              <button onClick={() => handleAddToCart(item)}>
                ADD TO CART
              </button>
            </div>

          </div>
        ))}

      </div>

      <ToastContainer position="top-right" autoClose={2000} />

    </div>
  );
}

export default Snacks;
