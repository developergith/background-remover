import React, { useState, useEffect, useContext } from "react";
import { assets } from "../../assets/assets";
import { X, Menu, Coins } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  SignedIn,
  SignedOut,
  useAuth,
  useClerk,
  UserButton,
  useUser,
} from "@clerk/clerk-react";
import { AppContext } from "../../Context/AppContext";

const Menubar = () => {
  const {credit}=useContext(AppContext);
  const [menuOpen, setMenuOpen] = useState(false);
 //clerk hooks
  const { openSignIn, openSignUp } = useClerk();

  const { user } = useUser();

  const {getToken}=useAuth();

  const openRegister = () => {
    openSignUp({});
  };
  const openLogin = () => {
    openSignIn({});
  };

  const getData=async()=>{
    console.log("hello ");
    const token=await getToken();
    console.log(token);
    console.log(user.id);        

  }


  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link className="flex items-center gap-2" to="/">
            <img
              src={assets.logo}
              alt="logo"
              className="h-10 w-10 object-contain"
            />
            <span className="text-lg sm:text-xl font-bold text-indigo-700">
              remove.<span className="text-gray-500">bg</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <SignedOut>
              <button
                onClick={() => openLogin()}
                className="text-sm text-gray-700 hover:text-indigo-600 font-medium transition"
              >
                Login
              </button>
              <button
                onClick={() => openRegister()}
                className="text-sm px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-semibold transition"
              >
                Sign Up
              </button>
            </SignedOut>
            <SignedIn>
              <div className="flex items-center gap-4">
                {/* Credit Badge */}

                <div className="flex items-center gap-2 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                  <Coins size={16} className="text-yellow-600" />
                  Credits <span className="text-bold">{credit==true?"5":"0"}</span>
                </div>
                <span className="text-base font-semibold text-indigo-700">
                  hii ,{" "}
                  {user
                    ? user.fullName.split(" ")[0]
                    : ""}
                </span>

                {/* User Profile Picture or Menu */}
                <UserButton />
              </div>
            </SignedIn>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            <button
              aria-label="Toggle Menu"
              onClick={() => setMenuOpen(true)}
              className="text-gray-700 hover:text-indigo-600"
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-[998]"
            onClick={() => setMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 h-full w-64 bg-white z-[999] shadow-lg transition-transform duration-300">
            <div className="flex justify-between items-center px-4 py-4 border-b">
              <span className="text-lg font-semibold text-indigo-700">
                Menu
              </span>
              <button onClick={() => setMenuOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col px-4 py-6 space-y-4">
              <SignedOut>
                <button
                  className="w-full text-gray-700 hover:text-indigo-600 text-center font-medium text-base transition"
                  onClick={() => {
                    openLogin();
                    /*
                    navigate("/login");
                    setMenuOpen(false);
                    */
                  }}
                >
                  Login
                </button>
                <button
                  className="w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-full transition"
                  onClick={() => {
                    openRegister();
                    /*
                    navigate("/signup");
                    setMenuOpen(false);
                    */
                  }}
                >
                  Sign Up
                </button>
              </SignedOut>
              <SignedIn>
                <SignedIn>
                  <SignedIn>
                    <div className="flex flex-col items-start gap-4 p-4 bg-white rounded-lg shadow-md text-gray-800">
                      {/* Top Row: User Greeting & Badge */}
                      <div className="flex items-center justify-between w-full">
                        <div>
                          <p className="text-sm text-gray-500">Welcome ,</p>
                          <p className="text-base font-semibold text-indigo-700">
                            {user ? user.fullName.split(" ")[0] : "User"}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold shadow">
                          <Coins size={16} className="text-yellow-600" />
                          Credits {credit?"5":"0"}
                        </div>
                      </div>

                      {/* Divider */}
                      <hr className="w-full border-gray-200" />

                      {/* Profile Section */}
                      <div className="w-full">
                        <UserButton />
                      </div>
                    </div>
                  </SignedIn>
                </SignedIn>
              </SignedIn>
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Menubar;
