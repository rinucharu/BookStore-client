import React from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSideBar from "../components/AdminSideBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBook, faPerson, faUsers } from "@fortawesome/free-solid-svg-icons";

const AdminHome = () => {
  return (
    <>
      <AdminHeader />

      <div className="grid grid-cols-[1fr_5fr]">
        <div>
          <AdminSideBar />
        </div>
        <div>
          <div className="flex justify-evenly mt-8">
            <div className="box bg-blue-900 rounded flex items-center justify-center gap-3">
              <div>
                <FontAwesomeIcon
                  icon={faBook}
                  className="text-5xl text-white"
                />
              </div>
              <div className="text-white text-2xl font-medium">
                <h2 className="">Total Number Of Books</h2>
                <h2 className="text-center"> 100+</h2>
              </div>
            </div>
            <div className="box bg-green-800 rounded flex items-center justify-center gap-3">
              <div>
                <FontAwesomeIcon
                  icon={faUsers}
                  className="text-5xl text-white"
                />
              </div>
              <div className="text-white text-2xl font-medium">
                <h2 className="">Total Number Of Users</h2>
                <h2 className="text-center"> 100+</h2>
              </div>
            </div>
            <div className="box bg-yellow-500 rounded flex items-center justify-center gap-3">
              <div>
                <FontAwesomeIcon
                  icon={faPerson}
                  className="text-5xl text-white"
                />
              </div>
              <div className="text-white text-2xl font-medium">
                <h2 className="">Total Number Of Employess</h2>
                <h2 className="text-center"> 100+</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminHome;
