import React, { useEffect, useState } from "react";
import { getSingleBook, makePayment } from "../services/allApi";
import { Link, useParams } from "react-router-dom";
import { baseUrl } from "../services/baseUrl";
import { loadStripe } from "@stripe/stripe-js";

const ViewBooks = () => {
  const [bookDetails, setBookDetails] = useState({});

  let { id } = useParams();

  useEffect(() => {
    getBookDetails();
  }, []);

  const getBookDetails = async () => {
    let token = localStorage.getItem("token");
    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    let apiResponse = await getSingleBook(id, reqHeader);
    // console.log(apiResponse.data);
    setBookDetails(apiResponse.data);
  };

  const buyBooks = async () => {
    const stripe = await loadStripe(
      "pk_test_51SNUnFJFRhIpIyQhAz5NdSiuj6TvHd6LLRPVpELOQ50S7qgNAsvANYBiM8JWABXdQ0nQepo9D4jroOfdju3TluVn00joyKxyqs"
    );
    console.log(stripe);

    let token = localStorage.getItem("token");

    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    let reqBody = {
      bookDetails: bookDetails,
    };

    let apiResponse = await makePayment(reqBody, reqHeader);
    console.log(apiResponse);
    if (apiResponse.status == 200) {
      let session = apiResponse.data.session;
      window.location.href = session.url;
    } else {
      alert("error Occurerd");
    }
  };
  return (
    <div className="px-4 py-10 md:px-10 lg:px-20 bg-gray-50 min-h-screen content-center">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden p-5 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex justify-center">
            <img
              // src={`${baseUrl}/uploads/${bookDetails.uploadedImages[0]}`}
              alt=""
              className="rounded-xl  w-full max-w-sm object-cover"
            />
          </div>
          <div className="space-y-4">
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-1 ">
                {bookDetails?.title}
              </h1>
              <h1 className="text-lg text-blue-600">{bookDetails?.author}</h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700 text-sm md:text-base">
              <p>
                <span className="font-semibold">Publisher:</span>{" "}
                {bookDetails.publisher}
              </p>
              <p>
                <span className="font-semibold">Language:</span>{" "}
                {bookDetails.language}
              </p>
              <p>
                <span className="font-semibold">No. of Pages:</span>{" "}
                {bookDetails.noOfPages}
              </p>
              <p>
                <span className="font-semibold">Price:</span> $
                {bookDetails.price}
              </p>
            </div>

            <div className="text-gray-600 leading-relaxed mt-4 text-sm md:text-base">
              {bookDetails.abstract ||
                "No abstract provided for this book. Please check the description later."}
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-4 mt-">
              <Link
                to={"/my-book"}
                className="text-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-200"
              >
                Back
              </Link>
              <button
                onClick={buyBooks}
                className="text-center bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition duration-200"
              >
                Buy ${bookDetails.price}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewBooks;
