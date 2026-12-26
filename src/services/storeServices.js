import { store_URLS, orders_URLS } from "./urls";

export async function getMenuStore(store_id) {
  const res = await fetch(store_URLS.home_store_menu(store_id));
  console.log("O QUE TEM EM STORE MENU: ", res);
  if (!res.ok) {
    return [];
  }
  const data = await res.json();
  return data.data;
}

export async function getStore() {
  const token = localStorage.getItem("token");
  if (token) {
    try {
      
      const store = await fetch(store_URLS.get_store, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      const myStore = await store.json();

      if (myStore.success !== false) {
        return myStore;
      } else {
        return null;
      }
    } catch (error) {
      console.log("ERROR GET STORE:", error);
    }
  }
}

export async function orderFood() {
  
  const token = localStorage.getItem("token");
  if (!token) {
    return { success: false, message: "You are not logged in!" };
  }
  try {
    const order = await fetch(orders_URLS.order, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    const data = await order.json();

    return data;
  } catch (error) {
    console.log(error);
  }
}

export async function updateMyStore(formFields) {
  
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const data = await fetch(store_URLS.store_profile_patch, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
        body: formFields,
      });

      //const result = await data.json()
      console.log("update my store: ", data.status);
      for (const [key, value] of formFields.entries()) {
        console.log(key, value);
      }
    } catch (error) {
      console.log(error);
    }
  }
}

export async function getMyStoreMenuItems() {
  const token = localStorage.getItem("token");
  console.log("chamou service item");
  if (token) {
    console.log("entrou aqui if");
    try {
      console.log("entrou try");
      const myStore = await fetch(store_URLS.my_store_menu, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      console.log("saiu do try");

      const items = await myStore.json();
      if (items.data !== null) {
        return items.data;
      }
    } catch (error) {
      console.log("error ", error);
    }
  } else {
    return null;
  }
}
