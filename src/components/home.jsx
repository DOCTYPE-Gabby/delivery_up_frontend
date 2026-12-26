import { useEffect, useState } from "react";
import styles from "../styles/home.module.css";
import { Link } from "react-router-dom";
import { user_URLS } from "../services/urls";

export default function Home() {
  const [stores, setStores] = useState([]);
  useEffect(() => {
    async function fetchStores() {
      try {
        const res = await fetch(user_URLS.home);
        const data = await res.json();

        setStores(data.rows);
      } catch (error) {
        console.log("Error", error);
      }
    }
    fetchStores();
  }, []);

  return (
    <main className={styles.home}>
      <ul className={styles.storeContainer}>
        {stores && stores.length > 0 ? (
          stores.map((store) => (
            <li key={store.store_id} className={styles.storeCard}>
              <h3>{store.store_name}</h3>

              <img
                className={styles.homeStorePicture}
                src={store.url}
                alt={store.store_name}
              />
              {console.log("o que vem em url store ", store.url)}
              <Link
                to={`${store.store_id}/menu`}
                className={styles.checkMenuBtn}
              >
                Check Menu
              </Link>
            </li>
          ))
        ) : (
          <h1>Oops! No content found :(</h1>
        )}
      </ul>
    </main>
  );
}
