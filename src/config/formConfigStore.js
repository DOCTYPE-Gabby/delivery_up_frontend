export const STORE_URL = "http://localhost:3000/create-store";
export const new_item_URL = "http://localhost:3000/my-store/new-item";

export const createStoreInputs = [
  { name: "store_name", placeholder: "Store Name", type: "text" },
  { name: "street_name", placeholder: "Street name", type: "text" },
  { name: "neighborhood", placeholder: "Neighborhood", type: "text" },
  { name: "zip_code", placeholder: "Postal code", type: "number" },
  { name: "number", placeholder: "Number", type: "number" },
  { name: "complement", placeholder: "Complement", type: "text" },
  { name: "city", placeholder: "City", type: "text" },
];

export const newItemInputs = [
  { name: "item_name", placeholder: "Dish Name", type: "text" },
  { name: "item_description", placeholder: "Item description", type: "text" },
  { name: "item_price", placeholder: "Item price", type: "text" },
];
