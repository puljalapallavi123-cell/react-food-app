
import React from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
} from "./CartSlice";

import "./Cart.css";

function Cart() {

  const cartItems = useSelector(
    globalState => globalState.cart.items
  );

  const dispatch = useDispatch();

  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">

      <h1>🛒 My Cart Details</h1>

      {cartItems.length === 0 ? (

        <h2>Your Cart is Empty!</h2>

      ) : (

        <>
          <div className="cart-products">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                  width="120"
                />

                <h3>{item.name}</h3>

                <h3>Price: ₹{item.price}</h3>

                <div className="quantity-controls">

                  <button
                    onClick={() =>
                      dispatch(decreaseQuantity(item.id))
                    }
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch(increaseQuantity(item.id))
                    }
                  >
                    +
                  </button>

                </div>

                <h3>
                  Total: ₹{item.price * item.quantity}
                </h3>

                <button
                  className="remove-btn"
                  onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }
                >
                  Remove
                </button>

              </div>

            ))}

          </div>

          <div className="cart-total">

            <h2>Grand Total: ₹{grandTotal}</h2>

          </div>
        </>

      )}

    </div>
  );
}

export default Cart;

