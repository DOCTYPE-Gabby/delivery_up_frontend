import { store_URLS, carts_URL } from "./urls";

export async function getCart() {
  const token = localStorage.getItem("token");
  
  if (!token) {
    return null;
  }

  try {
    const res = await fetch(carts_URL.cart_get, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();
    console.log("res cart", data.data);
    if (!data.success) {
      throw new Error("Cart Error");
    }

    console.log("cart service", data.data);
    return data.data || [];
  } catch (error) {
    console.log(error);
  }
}

export async function addToCart(item, quantity) {
  
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const res = await fetch(carts_URL.cart_post, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-type": "Application/Json",
        },
        body: JSON.stringify(item, quantity),
      });
      const data = await res.json();
      console.log("item carrinho:", item);
      console.log("erro", data);
      return data;
    } catch (error) {
      console.log(error);
    }
  } else {
    return null;
  }
}

export async function deleteFromCart(item_id) {
  const token = localStorage.getItem("token");
  if (!token) {
    return { message: "User not found", data: null };
  }

  if (!item_id) {
    return { message: "No item found" };
  }

  try {
   
    const req = await fetch(carts_URL.cart_delete, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-type": "Application/Json",
      },
      body: JSON.stringify({ item_id: item_id }),
    });

    const { data } = await req.json();
    if (data.success) {
      return data.data;
    }
  } catch (error) {
    console.log(error);
  }
}

export async function UpdateCartQtt(item_id, newValue) {
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href("/login");
  }
 
  const item = {
    item_id: item_id,
    quantity: newValue,
  };

  try {
    const req = await fetch(carts_URL.cart_patch, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(item),
    });
    const result = await req.json();
    if (result.success === true) {
      return result;
    } else {
      return result.message;
    }
  } catch (error) {
    console.log("patch cart:", error);
  }
}
