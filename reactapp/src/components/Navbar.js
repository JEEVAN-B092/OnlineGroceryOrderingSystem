import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import {faUser } from '@fortawesome/free-solid-svg-icons';


import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">GROCERY STORE</div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/orders">Orders</Link></li>
        <li>
            <Link to={"/ShoppingCart"}>
            <FontAwesomeIcon icon={faShoppingCart} size="1x"  />
            </Link>
        </li>
        <li>
            <Link to={"/Profile"}>
            <FontAwesomeIcon icon={faUser} size="1x" />
            </Link>
        </li>

      </ul>
    </nav>
  );
}
