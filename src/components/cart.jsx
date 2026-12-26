import { useEffect, useState } from "react";
import { checkAuthToken } from "../services/token";
import { orderFood } from "../services/storeServices";
import {
  getCart,
  deleteFromCart,
  UpdateCartQtt,
} from "../services/cartServices";
import { useNavigate } from "react-router-dom";
import styles from "../styles/carts.module.css";
import Unauthorized from "./unauthorized";

function HandleQuantityChange({
  item_id,
  currentQty,
  onQuantityUpdated,
  onRemoveLocal,
}) {
  async function increment() {
    if (currentQty >= 10) {
      return;
    }
    const result = await UpdateCartQtt(item_id, currentQty + 1);
    if (result?.success) {
      onQuantityUpdated({
        item_id: result.data.item_id,
        newQtt: result.data.newQtt,
      });
    }
  }

  async function decrement() {
    if (currentQty === 1) {
      if (onRemoveLocal) {
        onRemoveLocal(item_id);
      }
      await deleteFromCart(item_id);
      return;
    }

    const result = await UpdateCartQtt(item_id, currentQty - 1);

    if (result?.success) {
      onQuantityUpdated({
        item_id: result.data.item_id,
        newQtt: result.data.newQtt,
      });
    }
  }

  return (
    <div className={styles.qtt}>
      <div>
        <button onClick={() => decrement()}> - </button>
        <span>{currentQty}</span>

        <button onClick={() => increment()}> + </button>
      </div>
    </div>
  );
}

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [unauthorized, setUnauthorized] = useState(false);
  const [orderMessage, setOrderMessage] = useState(null);
  const navigate = useNavigate();

  function removeLocalItem(item_id) {
    setCart((prev) => prev.filter((item) => item.item_id !== item_id));
  }

  function updateQuantity({ item_id, newQtt }) {
    if (newQtt === 0) {
      setCart((prev) => prev.filter((item) => item.item_id !== item_id));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.item_id === item_id ? { ...item, quantity: newQtt } : item,
      ),
    );
  }
  useEffect(() => {
    async function renderCart() {
      const auth = checkAuthToken();
      if (!auth.isAuthenticated) {
        setUnauthorized(true);
        return;
      }

      const data = await getCart();

      setCart(Array.isArray(data) ? data : []);
    }

    renderCart();
  }, []);

  if (unauthorized) {
    return <Unauthorized />;
  }

  return (
    <div className={styles.cartContainer}>
      {cart.length === 0 ? (
        <div className={styles.emptyCart}>
          <h2>Oops! Your cart is empty</h2>
          <button onClick={() => navigate("/home")}>Home</button>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.item_id} className={styles.cartCard}>
              <h3>{item.item_name}</h3>
              <p>{item.item_description}</p>
              <h4>{item.price}</h4>
              <HandleQuantityChange
                item_id={item.item_id}
                currentQty={item.quantity}
                onQuantityUpdated={updateQuantity}
                onRemoveLocal={removeLocalItem}
              />
            </div>
          ))}

          <button
            className={styles.checkBtn}
            onClick={async () => {
              const msg = await orderFood();
              setOrderMessage(msg.message);
              setTimeout(() => {
                setOrderMessage("");
              }, 2000);
            }}
          >
            Checkout
          </button>
          <div className="msg">{orderMessage}</div>
        </>
      )}
    </div>
  );
}
