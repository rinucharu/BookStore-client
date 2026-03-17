import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { createBook, getUserBooks, paymentHistory } from "../services/allApi";
import EditProfile from "../components/EditProfile";
import { Card } from "flowbite-react";
import { baseUrl } from "../services/baseUrl";
import { Link } from "react-router-dom";

const ProfilePage = () => {
  const [userDetails, setUserDetails] = useState({});

  const [sellFlag, setSellFlag] = useState(true);
  const [bookFlag, setBookFlag] = useState(false);
  const [historyFlag, setHistoryFlag] = useState(false);

  const [preview, setPreview] = useState("");
  const [previewList, setPreviewList] = useState([]);
  const [userBooks, setUserBooks] = useState([]);

  const [paymentHis, setPaymentHis] = useState([]);
  console.log(paymentHis);

  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    imageUrl: "",
    noOfPages: 0,
    price: 0,
    discountPrice: 0,
    abstract: "",
    publisher: "",
    category: "",
    language: "",
    isbn: "",
    bookImages: [],
  });

  useEffect(() => {
    let user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      setUserDetails(user);
    }

    loadUserBooks();
    payHistory();
  }, []);

  const loadUserBooks = async () => {
    let token = localStorage.getItem("token");

    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    let apiResponse = await getUserBooks(reqHeader);
    setUserBooks(apiResponse.data);
  };

  const viewSellBook = () => {
    setSellFlag(true);
    setBookFlag(false);
    setHistoryFlag(false);
  };

  const viewBookStatus = () => {
    setSellFlag(false);
    setBookFlag(true);
    setHistoryFlag(false);
  };

  const viewHistory = () => {
    setSellFlag(false);
    setBookFlag(false);
    setHistoryFlag(true);
  };

  const handleFileChage = (e) => {
    let imgFile = e.target.files[0];
    setPreview(URL.createObjectURL(imgFile));
    setPreviewList([...previewList, URL.createObjectURL(imgFile)]);

    let aBookImages = bookData.bookImages;
    aBookImages.push(imgFile);
    setBookData({ ...bookData, bookImages: aBookImages });
  };

  const handleSubmit = async () => {
    const {
      title,
      author,
      imageUrl,
      noOfPages,
      price,
      discountPrice,
      abstract,
      publisher,
      category,
      language,
      isbn,
      bookImages,
    } = bookData;

    if (
      title == "" ||
      author == "" ||
      imageUrl == "" ||
      noOfPages == "" ||
      price == "" ||
      abstract == "" ||
      publisher == "" ||
      category == "" ||
      language == "" ||
      isbn == "" ||
      bookImages == []
    ) {
      alert("please fill the form");
    } else {
      let token = localStorage.getItem("token");
      let header = {
        Authorization: `Bearer ${token}`,
        " Content-Type": "multipart/form-data",
      };

      let reqBody = new FormData();
      for (let key in bookData) {
        if (key !== "bookImages") {
          reqBody.append(key, bookData[key]);
        } else {
          bookData.bookImages.forEach((eachImg) =>
            reqBody.append("bookImages", eachImg)
          );
        }
      }

      let apiResponse = await createBook(reqBody, header);
      console.log(apiResponse);
    }

    console.log(bookData);
  };

  const payHistory = async () => {
    let token = localStorage.getItem("token");

    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    let apiResponse = await paymentHistory(reqHeader);
    console.log(apiResponse.data);
    setPaymentHis(apiResponse.data);
  };

  return (
    <>
      <Header />
      <div className="bg-gray-700" style={{ height: "250px" }}></div>
      <div
        style={{
          width: "100px",
          marginTop: "-70px",
          marginLeft: "80px",
          height: "100px",
        }}
        className=" w-full border-12 border-white rounded-3xl "
      >
        <img src={userDetails ? userDetails.profile : ""} alt="" />
      </div>

      <div className="mx-25">
        <h1 className="text-xl font-bold">
          {userDetails ? userDetails.userName : "user"}
        </h1>
        <EditProfile />
      </div>

      <div className="flex justify-center items-center gap-3 py-5">
        <button
          onClick={viewSellBook}
          className="py-2 px-5   text-xl font-medium cursor-pointer bg-gray-300 hover:text-white hover:bg-black"
          style={{ transition: "0.3s" }}
        >
          Sell Book
        </button>
        <button
          onClick={viewBookStatus}
          className="py-2 px-5   text-xl font-medium cursor-pointer  bg-gray-300  hover:text-white hover:bg-black"
          style={{ transition: "0.3s" }}
        >
          Book Status
        </button>
        <button
          onClick={viewHistory}
          className="py-2 px-5   text-xl font-medium cursor-pointer  bg-gray-300  hover:text-white hover:bg-black"
          style={{ transition: "0.3s" }}
        >
          Purchase History
        </button>
      </div>

      {/* truth key operator */}
      {sellFlag && (
        <div className=" bg-gray-400 shadow-lg text-center text-black mx-40 p-7 my-10">
          <h1 className="text-3xl font-bold">Book Details</h1>

          <div className="grid grid-cols-2 gap-10 py-5">
            <div>
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, title: e.target.value })
                }
                type="text"
                className="w-full bg-white text-black text-xl rounded py-2 mb-5 px-2"
                placeholder="Title"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, author: e.target.value })
                }
                type="text"
                className="w-full bg-white text-black text-xl rounded py-2 mb-5 px-2"
                placeholder="Author"
              />

              <input
                onChange={(e) =>
                  setBookData({ ...bookData, noOfPages: e.target.value })
                }
                type="number"
                className="w-full bg-white text-black text-xl rounded py-2 mb-5 px-2"
                placeholder="No of Pages"
              />

              <input
                onChange={(e) =>
                  setBookData({ ...bookData, imageUrl: e.target.value })
                }
                type="text"
                className="w-full bg-white text-black text-xl rounded py-2 mb-5 px-2"
                placeholder="Image Url"
              />

              <input
                onChange={(e) =>
                  setBookData({ ...bookData, price: e.target.value })
                }
                type="text"
                className="w-full bg-white text-black text-xl rounded py-2 mb-5 px-2"
                placeholder="Price"
              />

              <input
                onChange={(e) =>
                  setBookData({ ...bookData, discountPrice: e.target.value })
                }
                type="text"
                className="w-full bg-white text-black text-xl rounded py-2 mb-5 px-2"
                placeholder="Discount Price"
              />

              <textarea
                onChange={(e) =>
                  setBookData({ ...bookData, abstract: e.target.value })
                }
                rows={4}
                name=""
                id=""
                placeholder="Abtract"
                className="w-full bg-white text-black text-xl rounded py-2 mb-5 px-2"
              ></textarea>
            </div>
            <div>
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, publisher: e.target.value })
                }
                type="text"
                className="w-full bg-white text-black text-xl rounded py-2 mb-5 px-2"
                placeholder="Publisher"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, language: e.target.value })
                }
                type="text"
                className="w-full bg-white text-black text-xl rounded py-2 mb-5 px-2"
                placeholder="Language"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, isbn: e.target.value })
                }
                type="text"
                className="w-full bg-white text-black text-xl rounded py-2 mb-5 px-2"
                placeholder="ISBN"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, category: e.target.value })
                }
                type="text"
                className="w-full bg-white text-black text-xl rounded py-2 mb-5 px-2"
                placeholder="Catagory "
              />

              <label htmlFor="picture">
                <input
                  onChange={(e) => handleFileChage(e)}
                  style={{ visibility: "hidden" }}
                  type="file"
                  name=""
                  id="picture"
                  accept="image/png,image/jpeg,image/jpg"
                />
                <img
                  // style={{ width: "200px" }}
                  className="w-50"
                  src={
                    preview
                      ? preview
                      : "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg"
                  }
                  alt=""
                />
              </label>

              <div className="flex mt-4 gap-2">
                {preview
                  ? previewList?.map((eachPreview) => (
                      <img src={eachPreview} alt="preview" className="w-25" />
                    ))
                  : ""}

                {previewList?.length < 3 && previewList.length > 0 ? (
                  <label htmlFor="picture">
                    <input
                      onChange={(e) => handleFileChage(e)}
                      style={{ visibility: "hidden" }}
                      type="file"
                      name=""
                      id="picture"
                      accept="image/png,image/jpeg,image/jpg"
                    />
                    <img
                      className="w-25"
                      src="https://static.vecteezy.com/system/resources/previews/011/693/502/non_2x/add-photo-icon-on-white-background-insert-photo-sign-flat-style-vector.jpg"
                      alt=""
                    />
                  </label>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              onClick={handleSubmit}
              className="font-medium bg-green-600 p-2 rounded cursor-pointer"
            >
              ADD BOOK
            </button>
            <button className="font-medium bg-red-600 p-2 rounded cursor-pointer">
              DELETE
            </button>
          </div>
        </div>
      )}
      {bookFlag && (
        <div className="mx-50 my-15">
          {userBooks?.length > 0 ? (
            <div className=" grid grid-cols-3 gap-5">
              {userBooks?.map((eachBook) => (
                <Card
                  className="max-w-sm border-0 shadow-lg"
                  imgAlt="Meaningful alt text for an image that is not purely decorative"
                  imgSrc={`${baseUrl}/uploads/${eachBook.uploadedImages[0]}`}
                >
                  <h5 className="text-2xl font-bold text-gray-900">
                    {eachBook?.title}
                  </h5>

                  <h6 className="text-2xl font-bold text-gray-900">
                    $ {eachBook?.price}
                  </h6>
                  <p className="font-normal text-gray-700 dark:text-gray-400">
                    {eachBook?.abstract}
                  </p>
                  <Link
                    to={`/view-books/${eachBook._id}`}
                    className="bg-blue-900 p-2 w-50 rounded text-white text-center mx-auto "
                  >
                    View More
                  </Link>
                </Card>
              ))}
            </div>
          ) : (
            <h1>No books found</h1>
          )}
        </div>
      )}
      {historyFlag && (
        <div className="py-6 mx-auto">
          {paymentHis?.length > 0 ? (
            <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
              <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                  <tr>
                    <th scope="col" className="px-6 py-3">
                      Title
                    </th>
                    <th scope="col" className="px-6 py-3">
                      userName
                    </th>
                    <th scope="col" className="px-6 py-3">
                      email
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Price
                    </th>
                    <th scope="col" className="px-6 py-3">
                      IMG
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Status
                    </th>
                  </tr>
                </thead>

                {paymentHis?.map((eachData) => (
                  <tbody>
                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                      <th
                        scope="row"
                        className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                      >
                        {eachData.title}
                      </th>
                      <td className="px-6 py-4"> {eachData?.author}</td>
                      <td className="px-6 py-4"> {eachData?.userMail}</td>
                      <td className="px-6 py-4">{eachData?.price}</td>
                      <td className="px-6 py-4">
                        <img
                          className="w-50"
                          src={`${baseUrl}/uploads/${eachData.uploadedImages[0]}`}
                          alt=""
                        />
                      </td>
                      <td className="px-auto py-auto text-right">
                        <button className="bg-green-800 px-4 p-2 rounded-xl text-white">
                          {" "}
                          Purchased
                        </button>
                      </td>
                    </tr>
                  </tbody>
                ))}
              </table>
            </div>
          ) : (
            <div className="flex justify-center flex-col items-center py-10">
              <img
                className="w-50"
                src="https://cdn.dribbble.com/users/604891/screenshots/16581214/media/bb111973c18ec6b36a067efdecc9a8ff.gif"
                alt=""
              />
              <h2 className="text-3xl font-medium">
                {" "}
                Book is not purchased yet
              </h2>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ProfilePage;
