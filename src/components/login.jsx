import { GenericForm } from "./genericForm";
import { sendFormPost } from "../services/formServices";
import { Link, useNavigate } from "react-router-dom";
import { loginInputs } from "../config/formConfigUser";
import { user_URLS } from "../services/urls";
import { useState, useEffect } from "react";

export default function Login() {
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/home");
    }
  }, [navigate]);

  return (
    <div className="loginContainer">
      <GenericForm
        inputs={loginInputs}
        onSubmit={async (event) => {
          event.preventDefault();
          setErrorMsg("");

          try {
            const response = await sendFormPost(event, user_URLS.login);
           

            if (response.success && response.token) {
              localStorage.setItem("token", response.token);
              navigate("/home");
            } 
          } catch (error) {
            setErrorMsg("Erro ao conectar com o servidor. Tente novamente.");
          }
        }}
        btnText={"Login"}
        cssClass={"loginForm"}
        errorMsg={errorMsg}
      />

      <p className="notAcc">
        Does not have an account? <Link to={"/register"}>Register Account</Link>
      </p>
    </div>
  );
}
