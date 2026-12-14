
import React from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
} from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./Cart.css";

function Cart() {

  const cartItems = useSelector(
    globalState => globalState.cart.items
  );

  const dispatch = useDispatch();

  // Calculate Grand Total
  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Remove Item Function
  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    toast.error("Item removed from cart!");
  };

  return (
    <div className="cart-container">

      <h1>🛒 My Shopping Cart</h1>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <p>Add some fresh products to your cart.</p>
        </div>

      ) : (

        <>

          <div className="cart-products">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                />

                <h3>{item.name}</h3>

                <p>Price: ₹{item.price}</p>

                {/* Quantity Controls */}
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

                {/* Product Total */}
                <h3>
                  Total: ₹{item.price * item.quantity}
                </h3>

                {/* Remove Button */}
                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item.id)}
                >
                  Remove
                </button>

              </div>

            ))}

          </div>

          {/* Grand Total */}
          <div className="cart-total">

            <h2>
              Grand Total: ₹{grandTotal}
            </h2>

            <button className="checkout-btn">
              Proceed to Checkout
            </button>

          </div>

        </>

      )}

      {/* Toast Notification */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />

    </div>
  );
}

export default Cart;
