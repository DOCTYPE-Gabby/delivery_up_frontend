import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { checkAuthToken } from "../services/token";
import styles from "../styles/orders.module.css";
import Unauthorized from "./unauthorized";
import { orders_URLS } from "../services/urls";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [unauthorized, setUnauthorized] = useState(false);
  const navigate = useNavigate();
  
  useEffect(() => {
    async function getOrders() {
      const auth = checkAuthToken();
      
      if (!auth.isAuthenticated) {
        setUnauthorized(true);
        return;
      }

      try {
        const res = await fetch(orders_URLS.user_get_orders, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${auth.token}`,
            "Content-Type": "application/json",
          },
        });

        const ordersBE = await res.json();
        const groupedOrders = ordersBE.reduce((acc, row) => {
          if (!acc[row.order_id]) {
            acc[row.order_id] = {
              order_id: row.order_id,
              status: row.status,
              total_price: row.total_price,
              created_at: row.created_at,
              items: [],
            };
          }

          acc[row.order_id].items.push({
            item_name: row.item_name,
            item_description: row.item_description,
            quantity: row.quantity,
            price: row.price,
          });

          return acc;
        }, {});

        const ordersArray = Object.values(groupedOrders);
        setOrders(ordersArray);
        
      } catch (error) {
        console.log(error);
      }
    }
    getOrders();
  }, []);
  if (unauthorized) {
    return <Unauthorized />;
  }

  return (
    <div className={styles.ordersContainer}>
      {orders.map((order) => (
        <div key={order.order_id} className={styles.orderCard}>
          <h3>Order: {order.order_id.slice(0, 8)}</h3>
          <p>Status: {order.status}</p>
          <p>Total: R$ {order.total_price}</p>

          <div className={styles.ordersItemsList}>
            {order.items.map((item, index) => (
              <div key={index} className={styles.itemRow}>
                <h4>
                  {item.item_name} (x{item.quantity})
                </h4>
                <p>{item.item_description}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
