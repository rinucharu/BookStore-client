import { faUser } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUser, googleLogin, loginUser } from "../services/allApi";
import { ToastContainer, toast } from "react-toastify";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "../context/authContext";


const Auth = ({ insideRegister }) => {


  const {saveToken}=useContext(AuthContext)


  const [formData, setFormData] = useState({
    userName: "",
    password: "",
    email: "",
  });

  const navigate = useNavigate();

  const registerUser = async () => {
    try {
      let apiResponse = await createUser(formData);
      if (apiResponse.status === 201) {
        toast("Successfully registered");
      } else {
        toast(apiResponse.data?.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      toast(error.response?.data?.message || "Registration failed");
    }
    setFormData({ userName: "", password: "", email: "" });
  };

  const loginBtnClick = async () => {
    try {
      let apiResponse = await loginUser(formData); // only data comes here
      console.log(apiResponse.status);
      if (apiResponse.status == 200) {
        toast("Successfully logged in");

        // localStorage.setItem("token", apiResponse.data.token);
        saveToken(apiResponse.data.token)
        localStorage.setItem("user", JSON.stringify(apiResponse.data.user));

        if (apiResponse.data.user.email == "admin@gmail.com") {
          // navigate to admin page
       
          navigate("/admin-home");
        } else {
          navigate("/");
        }
      } else {
        toast(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleGAuthDecode = async (googleToken) => {
    const decoded = jwtDecode(googleToken);
    console.log(decoded);

    let reqBody = {
      userName: decoded.name,
      email: decoded.email,
      profile: decoded.picture,
    };

    let apiResponse = await googleLogin(reqBody);
    console.log(apiResponse);

    if (apiResponse.status == 200 || apiResponse.status == 201) {
      localStorage.setItem("token", apiResponse.data.token);
      localStorage.setItem("user", JSON.stringify(apiResponse.data.user));

      navigate("/");
    } else {
      toast(apiResponse.response.data.message);
    }
  };

  return (
    <>
      <div className="bgAuth flex flex-col items-center justify-center">
        <h2 className="text-4xl font-bold ">BOOK STORE</h2>

        <div
          id="card"
          className="card mt-5 bg-gray-800 flex flex-col items-center p-10 text-white rounded shadow-xl"
        >
          <FontAwesomeIcon
            icon={faUser}
            className="text-white text-2xl text-center border p-4 border-white"
            style={{ borderRadius: "50%" }}
          />
          <h4 className="text-center text-white text-2xl">
            {insideRegister ? "Register" : "Login"}
          </h4>
          {insideRegister ? (
            <input
              value={formData.userName}
              onChange={(e) =>
                setFormData({ ...formData, userName: e.target.value })
              }
              type="text"
              className="bg-white shadow appearance-none mt-10  rounded w-full py-2 px-3 text-gray-700 leading-tight outline-none focus:outline-none focus:shadow-outline "
              placeholder="Username..."
            />
          ) : (
            ""
          )}
          <input
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            type="text"
            className="bg-white shadow appearance-none mt-3  rounded w-full py-2 px-3 text-gray-700 leading-tight outline-none focus:outline-none focus:shadow-outline "
            placeholder="Email..."
          />
          <input
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            type="password"
            className="bg-white shadow appearance-none mt-3  rounded w-full py-2 px-3 text-gray-700 leading-tight outline-none focus:outline-none focus:shadow-outline"
            placeholder="Password..."
          />
          {insideRegister ? (
            <button
              onClick={registerUser}
              className="w-full bg-green-600 py-2  mt-5 font-medium rounded-2xl"
            >
              register
            </button>
          ) : (
            <button
              onClick={loginBtnClick}
              className="w-full bg-green-600 py-2  mt-5 font-medium rounded-2xl"
            >
              Login
            </button>
          )}
          <p className="text-2xl mt-5">
            - - - - - - - - - - or - - - - - - - - - -{" "}
          </p>
          {/* google Auth */}
          <div className="w-full py-2 rounded-2xl">
            <GoogleLogin
              onSuccess={(credentialResponse) => {
                // console.log(credentialResponse);
                handleGAuthDecode(credentialResponse.credential);
              }}
              onError={() => {
                console.log("Login Failed");
              }}
            />
          </div>

          {insideRegister ? (
            <p className="font-medium">
              Already a User?{" "}
              <Link to={"/login"} className="text-blue-600">
                Login
              </Link>
            </p>
          ) : (
            <p className="font-medium">
              Are you a new User?{" "}
              <Link to={"/register"} className="text-blue-600">
                register
              </Link>
            </p>
          )}
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default Auth;
