import { useEffect, useState } from "react";
import { getMyStoreMenuItems } from "../services/storeServices";
import { Link } from "react-router-dom";
import styles from "../styles/storeMenu.module.css";
import { checkAuthToken } from "../services/token";
import Unauthorized from "./unauthorized";

export default function MyStoreMenu() {
  const [menu, setMenu] = useState(null);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    async function loadMenu() {
      const auth = checkAuthToken();
      if (!auth.isAuthenticated) {
        setUnauthorized(true);
        return;
      }
      const store = await getMyStoreMenuItems();
      setMenu(store);
      
    }
    loadMenu();
  }, []);
  if (unauthorized) {
    return <Unauthorized />;
  }
  return (
    <div className={styles.storeMenuContainer}>
      <h1>Menu</h1>
      {!menu || menu.length === 0 ? (
        "No Items Found, would you like to add a new item to the menu?"
      ) : (
        <ul>
          {menu.map((item, index) => (
            <li className={styles.menuItemCard} key={index}>
              <div
                className={styles.photoFrame}
                style={{ backgroundImage: `url(${item.url})` }}
              ></div>
              <h3>{item.item_name}</h3>
              <p>{item.item_description}</p>
            </li>
          ))}
        </ul>
      )}

      <Link to={"/my-store/add-new-item"} className={styles.btn}>
        Add New Item
      </Link>
    </div>
  );
}
