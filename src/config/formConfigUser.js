
export const login_URL = "http://localhost:3000/users/login";
export const userAdresses_URL_GET = "http://localhost:3000/users/my-addresses";

export const formsURLS = {
  register_URL: 'https://delivery-up-backend.onrender.com/api/register',
  user_addresses_URL_POST: 'https://delivery-up-backend.onrender.com/api/register-address'

}
export const registerInputs = [
  { name: "username", placeholder: "Username", type: "text" },
  { name: "email", placeholder: "E-mail", type: "email" },
  { name: "confirmEmail", placeholder: "Confirm E-mail", type: "email" },
  { name: "password_hash", placeholder: "Password", type: "password" },
  {
    name: "confirmPassword",
    placeholder: "Confirm Password",
    type: "password",
  },
];

export const addressInputsUser = [
  { name: "street_name", type: "text", placeholder: "Street Name" },
  { name: "neighborhood", type: "text", placeholder: "neighborhood" },
  { name: "zip_code", type: "number", placeholder: "Postal Code" },
  { name: "number", type: "number", placeholder: "Number" },
  { name: "complement", placeholder: "Complement", type: "text" },
  { name: "nickname", type: "text", placeholder: "Nickname" },
  { name: "city", placeholder: "City", type: "text" },
];

export const loginInputs = [
  { name: "email", type: "email", placeholder: "E-mail" },
  { name: "password_hash", type: "password", placeholder: "Password" },
];
