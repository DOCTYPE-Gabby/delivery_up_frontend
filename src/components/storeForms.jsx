import { GenericForm } from "./genericForm";
import { sendFormPost } from "../services/formServices";
import { createStoreInputs } from "../config/formConfigStore";
import { store_URLS } from "../services/urls";
import { useEffect, useState } from "react";
import { checkAuthToken } from "../services/token";
import Unauthorized from "./unauthorized";

export default function CreateStore() {
  const [unauthorized, setUnauthorized] = useState(false);
  const [token, setToken] = useState(null);
  useEffect(() => {
    const auth = checkAuthToken();
    if (!auth.isAuthenticated) {
      setUnauthorized(true);
    } else {
      setToken(auth.token);
    }
  }, []);

  if (unauthorized) {
    return <Unauthorized />;
  }

  return (
    <GenericForm
      inputs={createStoreInputs}
      onSubmit={async (event) => {
        const result = await sendFormPost(event, store_URLS.create_store);
        
      }}
      btnText={"Register Store"}
      cssClass={"createStoreForm"}
    />
  );
}
