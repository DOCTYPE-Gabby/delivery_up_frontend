export async function sendFormPost(event, url) {
  event.preventDefault();

  const form = event.target;
  console.log("event target:", event.target);
  const formData = new FormData(form);
  const formValues = Object.fromEntries(formData);

  try {
    console.log("O que o form está enviando:", JSON.stringify(formValues));
    const headers = { "content-type": "application/json" };
    const token = localStorage.getItem("token");
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const response = await fetch(url, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(formValues),
    });
    console.log("resposta form ----->", response);
    const res = await response.json();

    if (!response.ok || res.success === false) {
      let errorText = "An error ocurred.";

      if (Array.isArray(res.message)) {
        errorText = res.message[0]?.message || "Invalid data.";
      } else if (typeof res.message === "string") {
        errorText = res.message;
      }

      return {
        success: false,
        message: errorText,
      };
    }

    return res;
  } catch (error) {
    console.log(error);
  }
}

export async function sendFormMultipart(formData, url, method) {
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const result = await fetch(url, {
        method: `${method}`,
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      return await result.json();
    } catch (error) {
      console.log(error);
    }
  } else {
    return "Invalid token";
  }
}
