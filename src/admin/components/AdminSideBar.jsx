import React from "react";
import { Link } from "react-router-dom";

const AdminSideBar = () => {
  return (
    <div className="bg-blue-400 h-full">
      <div className="mx-10 p-4">
        <img
          src="https://png.pngtree.com/png-clipart/20190924/original/pngtree-business-people-avatar-icon-user-profile-free-vector-png-image_4815126.jpg"
          alt=""
        />

        <h1 className="text-xl">User Name</h1>
        <ul className="mt-10">
          <li>
            <Link to={"/admin-home"} className="text-white cursor-pointer text-xl">
              Home
            </Link>
          </li>
          <li>
            <Link to={"/admin-books"} className="text-white cursor-pointer text-xl">
              All Books/Users
            </Link>
          </li>
          <li>
            <Link to={"/admin-careers"} className="text-white cursor-pointer text-xl">
              Careers
            </Link>
          </li>
          <li>
            <Link to={"/admin-settings"} className="text-white cursor-pointer text-xl">
              Settings
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default AdminSideBar;
