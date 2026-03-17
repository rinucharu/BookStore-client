import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import React from "react";


const AdminHeader = () => {
  return (
    <>
      <div>
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img
              className="w-25"
              src="https://static.vecteezy.com/system/resources/previews/000/263/066/original/book-icon-vector.jpg"
              alt=""
            />
            <h1 className="text-3xl font-bold ">BOOK STORE</h1>
          </div>

          <div className="icons text-2xl">
            <button className="mx-5 border border-black py-2 px-3 rounded cursor-pointer hover:bg-black hover:text-white">
              <FontAwesomeIcon icon={faRightFromBracket} />
              Logout
            </button>
          </div>
        </div>

        <div className="marq bg-gray-800 text-white text-2xl p-1">
          <marquee behavior="" direction="">Welcome Admin! You're all set to manage and moniter the system</marquee>
        </div>
      </div>
    </>
  );
};

export default AdminHeader;
