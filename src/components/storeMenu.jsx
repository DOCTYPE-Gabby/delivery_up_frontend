import styles from "../styles/storeMenu.module.css";
import { addToCart } from "../services/cartServices";

export default function StoreMenu({ menuItems }) {
  
  if (!menuItems || menuItems.length === 0) {
    return (
      <div className={styles.menuList}>
        <p>This store has no menu yet.</p>
      </div>
    );
  }

  return (
    <div className={styles.storeMenuContainer}>
      <ul>
        {menuItems.map((item, index) => (
          <li className={styles.menuItemCard} key={index}>
            <div
              className={styles.photoFrame}
              style={{ backgroundImage: `url(${item.item_picture_url})` }}
            ></div>
            <h3>{item.item_name}</h3>
            <p>{item.item_description}</p>
            <button onClick={() => addToCart(item, 1)}>Add to cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
