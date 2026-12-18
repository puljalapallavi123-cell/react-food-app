
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./Cart.css";
import QRCode from "react-qr-code";

function Cart() {

  const cartItems = useSelector(
    globalState => globalState.cart.items
  );

  const dispatch = useDispatch();

  const [showQR, setShowQR] = useState(false);

  // Calculate Total Amount
  let totalAmount = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  );

  // Remove Single Item
  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    setShowQR(false);
    toast.error("Item removed from cart!");
  };

  // Clear Entire Cart
  const handleClearCart = () => {
    dispatch(clearCart());
    setShowQR(false);
    toast.success("Cart cleared successfully!");
  };

  // Proceed to Payment
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    setShowQR(true);
  };

  // UPI Payment URL
  const upiPaymentURL =
    `upi://pay?pa=7981761837@ybl&pn=NestoStore&am=${totalAmount.toFixed(2)}&cu=INR`;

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

          {/* Clear Cart Button */}
          <div className="clear-cart-section">
            <button
              className="clear-cart-btn"
              onClick={handleClearCart}
            >
              🗑️ Clear Cart
            </button>
          </div>

          {/* Cart Products */}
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
                    onClick={() => {
                      dispatch(decreaseQuantity(item.id));
                      setShowQR(false);
                    }}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => {
                      dispatch(increaseQuantity(item.id));
                      setShowQR(false);
                    }}
                  >
                    +
                  </button>

                </div>

                <h3>
                  Total: ₹{item.price * item.quantity}
                </h3>

                {/* Remove Item */}
                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item.id)}
                >
                  Remove Item
                </button>

              </div>

            ))}

          </div>

          {/* Grand Total */}
          <div className="cart-total">

            <h2>
              Grand Total: ₹{totalAmount.toFixed(2)}
            </h2>

            <button
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>

          </div>

          {/* UPI QR Code */}
          {showQR && (

            <div className="payment-section">

              <h2>UPI Payment</h2>

              <h4>
                Scan UPI QR to Pay ₹{totalAmount.toFixed(2)}
              </h4>

              <div className="qr-code">

                <QRCode
                  value={upiPaymentURL}
                  size={220}
                />

              </div>

              <p>
                UPI ID: 7981761837@aybl
              </p>

              <p>
                Payee Name: NestoStore
              </p>

              <p className="payment-note">
                Scan this QR code using any UPI payment app.
              </p>

            </div>

          )}

        </>

      )}

      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />

    </div>
  );
}

export default Cart;
