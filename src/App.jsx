import React from "react";
import { assets } from "./assets/assets";
import Menubar from "./components/Menubar/Menubar";
import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import {Toaster} from 'react-hot-toast'
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import Footer from "./components/Footer/Footer";
import Pricing from "./components/Pricing/Pricing";
import TryNow from "./components/TryNow/Trynow";
import { Contact } from "lucide-react";
import UserSyncHandler from "./components/UserSyncHandler/UserSyncHandler";


const App = () => {
  return <div>
     {/* <UserSyncHandler /> */}
      <Menubar/>
    <Toaster/>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/pricing" element={<Pricing/>}></Route>
      <Route path="/trynow" element={<TryNow/>}></Route>
      <Route path="/contact" element={<Contact/>}></Route>
    </Routes>
    <Footer/>
  </div>
};

export default App;
