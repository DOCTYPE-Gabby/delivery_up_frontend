import { useState, useEffect } from "react";
import { checkAuthToken } from "../services/token";
import { useNavigate } from "react-router-dom";
import Unauthorized from "./unauthorized";
import { wallet_URLS } from "../services/urls";

async function deposit(token, value) {
  if (!token) {
    return;
  }

  try {
    const data = await fetch(wallet_URLS.wal_post, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount: value }),
    });

    const res = await data.json();
    return res.message;
  } catch (error) {
    console.log(error);
  }
}

export default function Deposit() {
  const [unauthorized, setUnauthorized] = useState(false);
  const [value, setValue] = useState(0);
  const [token, setToken] = useState(null);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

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
    <div className="wallet">
      <input
        type="number"
        value={value}
        onChange={(e) => {
          setValue(Number(e.target.value));
        }}
        placeholder="Amount"
      />
      <div className="errorMsg">{msg}</div>
      <button
        onClick={() => {
          const msg = deposit(token, value);
          setMsg(msg);
          setTimeout(() => {
            setMsg("");
          }, 3000);
        }}
      >
        Deposit      </button>
    </div>
  );
}
