import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSideBar from "../components/AdminSideBar";
import { getAllBooks, getAllUsers } from "../../services/allApi";
import { baseUrl } from "../../services/baseUrl";

const AdminBooks = () => {
  const [showBooks, setShowBooks] = useState(true);
  const [searchKey, setSearchKey] = useState("");
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadBooks();
  }, [searchKey]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadBooks = async () => {
    let token = localStorage.getItem("token");
    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    let apiResponse = await getAllBooks(reqHeader, searchKey);
    console.log(apiResponse.data);
    setBooks(apiResponse.data);
  };

  const loadUsers = async () => {
    let token = localStorage.getItem("token");
    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    let apiResponse = await getAllUsers(reqHeader);
    setUsers(apiResponse.data);
  };
  return (
    <div>
      <AdminHeader />

      <div className="grid grid-cols-[1fr_5fr]">
        <div>
          <AdminSideBar />
        </div>
        <div className="bg-gray-100">
          <h1 className="text-center text-2xl mt-4 fond-bold">All books</h1>
          <div className="flex justify-center gap-4 my-5">
            <button
              onClick={() => setShowBooks(true)}
              className="bg-gray-400 rounded p-2 cursor-pointer"
            >
              Book List
            </button>
            <button
              onClick={() => setShowBooks(false)}
              className="bg-gray-400 rounded p-2 cursor-pointer"
            >
              Users
            </button>
          </div>
          {showBooks ? (
            <>
              <div className="input text-center">
                <input
                  onChange={(e) => {
                    setSearchKey(e.target.value);
                  }}
                  type="text"
                  className="bg-gray-800 p-2 text-white w-100 rounded"
                  placeholder="Search Books"
                />
              </div>
              <div className="mx-6 ">
                {books?.length > 0 ? (
                  <div className="grid grid-cols-4 gap-5">
                    {books?.map((eachBooks) => (
                      <div className="shadow-lg my-3 bg-white rounded">
                        <img
                          className="w-100 p-10"
                          src={`${baseUrl}/uploads/${eachBooks.uploadedImages[0]}`}
                          alt=""
                        />
                        <h2 className="text-center text-blue-500 text-3xl">
                          {eachBooks?.title}
                        </h2>
                        <h2 className="text-center text-xl">
                          {eachBooks?.author}
                        </h2>
                        <h2 className="text-center text-blue-700">
                          $ {eachBooks?.price}
                        </h2>
                      </div>
                    ))}
                  </div>
                ) : (
                  <h1>Noo Books Found</h1>
                )}
              </div>
            </>
          ) : (
            <div className="my-4" >
              {users?.length > 0 ? (
                <div className="mx-6 grid grid-cols-3 gap-4">
                  {users?.map((eachUsers, index) => (
                    <div key={index} className=" bg-white shadow-sm">
                      <h1 className="text-red-600 text-center">ID: {eachUsers._id}</h1>
                      <div className="flex gap-5">
                        <img
                          className="w-25"
                          src="https://placeholderimagegenerator.com/wp-content/uploads/2024/12/Dark-person-placeholder-image-portrait_jpg_.jpg"
                          alt=""
                        />
                        <div>
                          <h2>User name : {eachUsers.userName}</h2>
                          <h2>EMail : {eachUsers.email}</h2>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <h1>Noo user found...</h1>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminBooks;
