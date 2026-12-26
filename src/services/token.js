export function checkAuthToken() {
  const token = localStorage.getItem("token");
  console.log("tem token? ", token);
  if (!token) {
    return { isAuthenticated: false, token: null };
  }

  try {
    const base64Payload = token.split(".")[1];
    const payload = JSON.parse(atob(base64Payload));

    const nowInSeconds = Math.floor(Date.now() / 1000);

    if (payload.exp < nowInSeconds) {
      localStorage.removeItem("token");
      return { isAuthenticated: false };
    }

    return { isAuthenticated: true, token: token };
  } catch (error) {
    localStorage.removeItem("token");
    return { isAuthenticated: false };
  }
}
