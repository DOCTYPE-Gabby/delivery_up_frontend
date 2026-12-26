import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "../components/createAccount";
import Login from "../components/login";
import Header from "../components/header";
import CreateStore from "../components/storeForms";
import Home from "../components/home";
import AddressPage from "../components/address";
import StorePage from "../components/storePage";
import Cart from "../components/cart";
import Deposit from "../components/deposit";
import UserProfile from "../components/userProfile";
import Orders from "../components/orders";
import { MyStore } from "../components/myStore";
import MyStoreMenu from "../components/myStoreMenu";
import AddNewItem from "../components/itemForm";
import { NotFound } from "../components/404";
import Footer from "../components/footer";

export default function Router() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-store" element={<CreateStore />} />
        <Route path="/home" element={<Home />} />
        <Route path="/register-address" element={<AddressPage />} />
        <Route path="/my-addresses" element={<AddressPage />} />
        <Route path="/home/:store_id/:view" element={<StorePage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/deposit" element={<Deposit />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/my-store" element={<MyStore />} />
        <Route path="/my-store/menu" element={<MyStoreMenu />} />
        <Route path="/my-store/add-new-item" element={<AddNewItem />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
