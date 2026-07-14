import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import ServiceDetails from "./pages/ServiceDetails/ServiceDetails";
import PackageDetails from "./pages/PackageDetails/PackageDetails";
import PackageDetail from "./pages/PackageDetails/PackageDetail";

import Cart from "./pages/Cart/Cart";
import Address from "./pages/Address/Address";
import AddAddress from "./pages/Address/AddAddress";
import DateTime from "./pages/DateTime/DateTime";
import Checkout from "./pages/Checkout/Checkout";
import Payment from "./pages/Payment/Payment";

// New Pages
import Booking from "./pages/Booking/Booking";
import Profile from "./pages/Profile/Profile";
import Refer from "./pages/Refer/Refer";
import Wallet from "./pages/Wallet/Wallet";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Otp from "./pages/Otp/Otp";
import EditProfile from "./pages/Profile/EditProfile";
import Layout from "./components/Layout";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />

          <Route path="/service/:catId" element={<ServiceDetails />} />
          <Route path="/package/:subcatId" element={<PackageDetails />} />
          <Route path="/package-detail/:id" element={<PackageDetail />} />

          <Route path="/cart" element={<Cart />} />
          <Route path="/address" element={<Address />} />
          <Route path="/add-address" element={<AddAddress />} />
          <Route path="/date-time" element={<DateTime />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment" element={<Payment />} />

          <Route path="/booking" element={<Booking />} />
          <Route path="/refer" element={<Refer />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/account" element={<Profile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
        </Route>

        {/* Login pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/otp" element={<Otp />} />
      </Routes>
    </BrowserRouter>
  );
}
