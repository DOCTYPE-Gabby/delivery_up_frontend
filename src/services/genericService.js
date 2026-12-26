import { sendFormMultipart } from "../services/formServices";

export default async function handleGenericSubmit(
  event,
  photosObj,
  url,
  method,
) {
  console.log("CHEGOU NO HANDLE SUBMIT! O evento é:", event);
  if (event && typeof event.preventDefault === "function") {
    event.preventDefault();
  } else {
    console.error("OPA! O que chegou no event foi isso aqui:", event);
  }
  const formElement = event && event.currentTarget ? event.currentTarget : null;
  const formData = formElement ? new FormData(formElement) : new FormData();

  if (photosObj) {
    Object.keys(photosObj).forEach((key) => {
      if (photosObj[key]) {
        formData.append(key, photosObj[key]);
        console.log("o que o front manda:", formData);
      }
    });
  }

  const response = await sendFormMultipart(formData, url, method);
  return response.message;
}
