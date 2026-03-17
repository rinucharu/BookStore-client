import {
  faInstagram,
  faXTwitter,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Dropdown, DropdownItem } from "flowbite-react";
import { AuthContext } from "../context/authContext";

const Header = () => {
  const [isLoggined, setIsLoggined] = useState(false);
  const [userDetails, setUserDetails] = useState({});
  const [logout, setLogout] = useState(false);

  const { logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();
  useEffect(() => {
    let token = localStorage.getItem("token");
    if (token) {
      setIsLoggined(true);
    } else {
      setIsLoggined(false);
    }

    let user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setUserDetails(user);
    } else {
      setUserDetails({});
    }
  }, [logout]);

  const onLogoutClick = () => {
  logoutUser()
    setLogout(true);
    navigate("/");
  };

  return (
    <div className="shadow-md w-full bg-white">
      <div className="flex justify-between items-center px-4 md:px-10 py-3">
        <div className="flex items-center gap-3">
          <img
            className="w-12 h-12 object-contain"
            src="https://static.vecteezy.com/system/resources/previews/000/263/066/original/book-icon-vector.jpg"
            alt="Book Store Logo"
          />
          <h1 className="text-2xl md:text-4xl font-semibold text-blue-900">
            BOOK STORE
          </h1>
        </div>
        <div className="flex items-center gap-4 ">
          <div className="hidden md:flex items-center gap-4 text-xl text-gray-700">
            <FontAwesomeIcon
              icon={faInstagram}
              className="hover:text-pink-600 transition"
            />
            <FontAwesomeIcon
              icon={faXTwitter}
              className="hover:text-sky-400 transition"
            />
            <FontAwesomeIcon
              icon={faFacebook}
              className="hover:text-blue-600 transition"
            />
          </div>

          {isLoggined ? (
            <div className="relative">
              {" "}
              <img
                className="w-10 rounded-full "
                src={userDetails?.profile}
                alt=""
              />
              <Dropdown
                dismissOnClick={false}
                className="text-transparent absolute inline text-2xl top-3 "
              >
                <DropdownItem>
                  {" "}
                  <Link to={"/profile"}>Profile</Link>
                </DropdownItem>
                <DropdownItem>
                  <button onClick={onLogoutClick}>Sign Out</button>
                </DropdownItem>
              </Dropdown>
            </div>
          ) : (
            <Link
              to={"/login"}
              className="border border-gray-600 px-4 py-1 rounded-2xl text-sm md:text-base hover:bg-gray-100 transition"
            >
              Login
            </Link>
          )}

          {/* <button
            className="md:hidden text-2xl text-gray-700"
            onClick={toggleMenu}
          >
            {menuOpen ? <HiX /> : <HiMenu />}
          </button> */}
        </div>
      </div>

      <div className="bg-black text-white">
        <ul className="flex flex-col md:flex-row justify-center items-center gap-5 py-4">
          <li className="hover:text-blue-400 transition">
            <Link to={"/"}>Home</Link>{" "}
          </li>
          <li className="hover:text-blue-400 transition">
            <Link to={"/my-book"}>Book</Link>
          </li>
          <li className="hover:text-blue-400 transition">
            <Link to={"/careers"}>Careers</Link>
          </li>
          <li className="hover:text-blue-400 transition">
            <Link to={"/contact"}>Contact</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
