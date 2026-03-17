import React, { useContext, useEffect, useState } from "react";
import Header from "../components/Header";
import { getAllBooks } from "../services/allApi";
import { Card } from "flowbite-react";
import { baseUrl } from "../services/baseUrl";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/authContext";

const AllBooks = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [catagory, setCatagory] = useState([]);
  const [books, setBooks] = useState([]);
  const [duplicatedBooks, setDuplicatedBooks] = useState([]);

  const { token } = useContext(AuthContext);

  useEffect(() => {
    if (token) {
      setIsLoggedIn(true);
      getBooks();
    }
  }, []);

  const getBooks = async (search) => {
    try {
   
      let header = {
        Authorization: `Bearer ${token}`,
      };

      let apiResponse;
      if (search) {
        apiResponse = await getAllBooks(header, search);
      } else {
        apiResponse = await getAllBooks(header, "");
      }

      let data = apiResponse.data;
      setBooks(data);
      setDuplicatedBooks(data);

      // let categories = data.map((eachData) => eachData.category);

      let categories = [];

      data.forEach((eachBook) => {
        console.log(data);
        if (!categories.includes(eachBook.category)) {
          categories.push(eachBook.category);
        }
      });
      setCatagory(categories);
      console.log(categories);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredBook = (cat) => {
    let filterBooks = duplicatedBooks.filter(
      (eachBook) => eachBook.category == cat
    );
    setBooks(filterBooks);
  };

  return (
    <>
      <Header />

      {isLoggedIn ? (
        <div>
          <h1 className="text-center text-4xl py-3">Collection</h1>
          <div className="flex justify-center gap-2 py-3">
            <input
              onChange={(e) => {
                getBooks(e.target.value);
              }}
              type="text"
              className="w-100 border p-2 rounded bg-white text-black"
              placeholder="Search here...."
            />
            <button
              onClick={getBooks}
              className="bg-blue-800 text-white p-2 font-medium rounded cursor-pointer"
            >
              Search
            </button>
          </div>

          <div className="grid grid-cols-[1fr_5fr] mt-10 mx-10 py-10">
            <div className="">
              {/* to display each category */}

              {catagory?.map((eachCategory, index) => (
                // <li key={index}>{eachCategory}</li>
                <div>
                  <input
                    onChange={() => filteredBook(eachCategory)}
                    type="radio"
                    name="categary"
                    id={index}
                  />
                  <label htmlFor={index}>{eachCategory}</label>
                </div>
              ))}
            </div>
            <div>
              {/* to Show all Books */}
              {books.length > 0 ? (
                <div className="grid grid-cols-3 gap-4">
                  {books?.map((eachBook, index) => (
                    <Card
                      key={index}
                      className="max-w-sm shadow-lg border-0 rounded"
                      imgAlt="Meaningful alt text for an image that is not purely decorative"
                      imgSrc={`${baseUrl}/uploads/${eachBook.uploadedImages[0]}`}
                    >
                      <div className="p-3">
                        <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                          {eachBook.title}
                        </h5>
                        <p className="font-normal text-gray-700 dark:text-gray-400">
                          {eachBook.abstract}
                        </p>
                      </div>
                      <Link
                        to={`/view-books/${eachBook._id}`}
                        className="w-25 p-2 bg-blue-700 rounded text-center"
                      >
                        View More
                      </Link>
                    </Card>
                  ))}
                </div>
              ) : (
                <h1 className="text-4xl text-center font-light">
                  Nooo Books Found
                </h1>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex justify-center items-center gap-2 flex-col">
          <img
            src="https://cdn-icons-gif.flaticon.com/15164/15164868.gif"
            alt=""
            className="w-100"
          />
          <h2 className="text-4xl">Please Login</h2>
        </div>
      )}
    </>
  );
};

export default AllBooks;
