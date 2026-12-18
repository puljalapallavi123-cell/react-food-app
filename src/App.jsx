
import React from "react";

import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  Navigate
} from "react-router-dom";

import { useSelector } from "react-redux";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./Nonveg";
import Snacks from "./Snacks";
import Fruits from "./Fruits";
import AboutUs from "./Aboutus";
import Cart from "./Cart";

import "./App.css";

function App() {

  const cartItems = useSelector(
    (globalState) => globalState.cart?.items || []
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>

      <div className="app-container">

        {/* NAVBAR */}

        <nav className="navbar">

          {/* LOGO */}

          <div className="company-logo">
            <h1>
              Nesto<span>.</span>
            </h1>

            <p>GROCERY DELIVERY</p>
          </div>

          {/* NAVIGATION LINKS */}

          <div className="nav-menu">

            <Link to="/home" className="nav-link">
              🏠 Home
            </Link>

            <Link to="/veg" className="nav-link">
              🥗 Veg
            </Link>

            <Link to="/nonveg" className="nav-link">
              🍗 Non-Veg
            </Link>

            <Link to="/fruits" className="nav-link">
              🍎 Fruits
            </Link>

            <Link to="/snacks" className="nav-link">
              🍿 Snacks
            </Link>

            <Link to="/aboutus" className="nav-link">
              ℹ️ About Us
            </Link>

            <Link to="/cart" className="nav-link">
              🛒 Cart

              <span className="cart-count">
                {cartCount}
              </span>
            </Link>

          </div>

        </nav>

        {/* MAIN CONTENT */}

        <main className="main-content">

          <Routes>

            <Route
              path="/"
              element={<Navigate to="/home" replace />}
            />

            <Route
              path="/home"
              element={<Home />}
            />

            <Route
              path="/veg"
              element={<Veg />}
            />

            <Route
              path="/nonveg"
              element={<NonVeg />}
            />

            <Route
              path="/fruits"
              element={<Fruits />}
            />

            <Route
              path="/snacks"
              element={<Snacks />}
            />

            <Route
              path="/aboutus"
              element={<AboutUs />}
            />

            <Route
              path="/cart"
              element={<Cart />}
            />

            {/* PAGE NOT FOUND */}

            <Route
              path="*"
              element={<Navigate to="/home" replace />}
            />

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;
