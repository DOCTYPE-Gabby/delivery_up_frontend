import "../styles/header.css";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import HamburgerMenu from "./hamburgerMenu";

export default function Header() {
  const location = useLocation();
  const [hambMenu, setIsOpen] = useState(false);

  return (
    <header className="headerContainer">
      <div className="jdLogo">
        <Link className="goHome" to={"/home"} title="Home">
          <img
            src="https://res.cloudinary.com/bc7ozxpq/image/upload/v1793628790/dupLogo.png"
            alt="DeliveryUp-logo"
          />
        </Link>
      </div>
      <div className="headerMenu">
        <Link className="headerBtn" to={"/cart"}>
          <img src="/imgs/cart.svg" alt="cart logo" title="Cart" />
        </Link>
        <button
          className="headerBtn"
          onClick={() => {
            setIsOpen(true);
          }}
        >
          <img src="/imgs/person.svg" alt="menu logo" title="User Account" />
        </button>
        <HamburgerMenu isOpen={hambMenu} setIsOpen={setIsOpen} />
      </div>
    </header>
  );
}
