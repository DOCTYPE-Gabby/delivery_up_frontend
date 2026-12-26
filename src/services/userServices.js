import { user_URLS } from "./urls";

export async function loadUser() {
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const data = await fetch(user_URLS.user, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": `application/json`,
        },
      });

      const userGet = await data.json();
      console.log("user do back ", userGet);
      return userGet.data;
    } catch {
      console.log("erro fetch loadUser");
      return null;
    }
  }
}

export async function patchUser(user, photo) {
  
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const formData = new FormData();
      formData.append("user_name", user.user_name);
      formData.append("email", user.email);
      console.log("o que o form esta enviando? ", formData);
      console.log("photo frint ", photo);
      if (photo) {
        formData.append("profile_photo", photo);
      }

      const data = await fetch(user_URLS.update, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const res = await data.json();
      console.log("user fetch atualizar", res);
    } catch (error) {
      console.log(error);
    }
  }
}
