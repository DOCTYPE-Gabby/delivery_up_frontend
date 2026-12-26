import { GenericForm } from "./genericForm";
import { sendFormPost } from "../services/formServices";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  addressInputsUser} from "../config/formConfigUser";
import { checkAuthToken } from "../services/token";
import Unauthorized from "./unauthorized";
import { user_URLS } from "../services/urls";

function RegisterAddress() {
  const navigate = useNavigate();
  const [unauthorized, setUnauthorized] = useState(false);
  const [token, setToken] = useState(null);
  const [msg, setMsg] = useState("");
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
      inputs={addressInputsUser}
      onSubmit={async (event) => {
        const response = await sendFormPost(event, user_URLS.user_addresses_URL_POST);

        
        if (response.success) {
          setMsg(response.message);
          setTimeout(() => {
            setMsg("");
          }, 3000);
          navigate("/my-addresses");
        } else {
          setMsg(response.message);
        }
      }}
      btnText={"Register Address"}
      cssClass={"addressForm"}
      errorMsg={msg}
    />
  );
}

function AddressList() {
  const [addresses, setAddresses] = useState([]);
  const [unauthorized, setUnauthorized] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    async function fetchAddresses() {
    
      
      const auth = checkAuthToken();
      if (!auth.isAuthenticated) {
        setUnauthorized(true);
        return;
      }
      try {
      
        const res = await fetch(user_URLS.user_addresses_get, {
          method: "GET",
          headers: { Authorization: `Bearer ${auth.token}` },
        });
        const response = await res.json();
       
        setAddresses(response.data);
      } catch (error) {
        console.log(error);
      }
    }
    fetchAddresses();
  }, []);
  if (unauthorized) {
    return <Unauthorized />;
  } else {
    return (
      <div className="addresses-container">
        <h2>My Addresses</h2>
        {addresses && addresses.length > 0 ? (
          addresses.map((addr, index) => (
            <p key={index}>
              {addr.street_name} {addr.number} {addr.neighborhood} {addr.city}{" "}
              {addr.zip_code}
            </p>
          ))
        ) : (
          <p>You still haven't registered any address yet!</p>
        )}

        <Link className="new_addr_btn" to="/register-address">
          Register New Address
        </Link>
      </div>
    );
  }
}

export default function AddressPage() {
  const location = useLocation();
  const path = location.pathname;

  return (
    <div>
      {path === "/register-address" && <RegisterAddress />}
      {path === "/my-addresses" && <AddressList />}
    </div>
  );
}
