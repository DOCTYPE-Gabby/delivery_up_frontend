import { sendFormPost } from "../services/formServices";
import { useNavigate } from "react-router-dom";
import { registerInputs } from "../config/formConfigUser";
import { user_URLS } from "../services/urls";
import { GenericForm } from "./genericForm";
import { useState, useEffect } from "react";

export default function Register() {
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/home");
    }
  }, [navigate]);

  return (
    <GenericForm
      inputs={registerInputs}
      onSubmit={async (event) => {
        event.preventDefault();
        setErrorMsg("");
        const response = await sendFormPost(event, user_URLS.register_URL);
       
        if (typeof response === "string") {
          
          setErrorMsg(response);
        }
      }}
      btnText={"Register"}
      cssClass={"createAccountForm"}
      errorMsg={errorMsg}
    />
  );
}
