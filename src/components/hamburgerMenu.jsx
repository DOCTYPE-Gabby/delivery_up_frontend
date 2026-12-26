import { Link } from "react-router-dom";
import "../styles/hamburgerMenu.css";

export default function HamburgerMenu({ isOpen, setIsOpen }) {
  if (!isOpen) {
    return null;
  }
  return (
    <>
      <div className="hamburgerMenu">
        <ul className="myAccount">
          <button
            className="xBtn"
            title="Close Menu"
            onClick={() => {
            
              setIsOpen(false);
            }}
          >
            x
          </button>
          <li>
            <Link to={"/profile"}>My Profile</Link>
          </li>
          <li>
            <Link to={"/orders"}>Orders</Link>
          </li>
          <li>
            <Link to={"/deposit"}>Wallet</Link>
          </li>
          <li>
            <Link to={"/my-addresses"}>My Adresses</Link>
          </li>
          <li>
            <Link to={"/my-store"}>My Store</Link>
          </li>
        </ul>
      </div>
    </>
  );
}
