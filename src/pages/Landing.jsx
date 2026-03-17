import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import "./landing.css";
import { getHomeBooks } from "../services/allApi";
import { baseUrl } from "../services/baseUrl";

const Landing = () => {
  const [bookData, setBookData] = useState([]);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    let apiResponse = await getHomeBooks();
    let data = apiResponse.data;
    setBookData(data);
  };

  return (
    <>
      <Header />

      {/* Hero Section */}
      <div className="home-section text-center flex flex-col items-center justify-center px-4 py-20 md:py-40 bg-cover bg-center">
        <div className="home-content max-w-2xl">
          <h2 className="text-white text-4xl sm:text-5xl md:text-7xl font-bold">
            Wonderful Gifts
          </h2>
          <p className="text-white text-lg sm:text-xl md:text-2xl mt-3">
            Give your family and friends a book
          </p>
          <input
            type="text"
            placeholder="Search books"
            className="bg-white shadow mt-5 rounded-2xl w-full md:w-96 py-3 px-3 text-gray-700 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      </div>

      {/* New Arrivals */}
      <div className="arrival-section text-center py-10 px-5 md:px-20">
        <h6 className="text-2xl md:text-3xl font-medium">New Arrival</h6>
        <h3 className="text-3xl md:text-5xl my-4 font-bold">
          Explore Our Latest Collection
        </h3>

        {bookData?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
            {bookData.map((eachBook) => (
              <div
                key={eachBook._id}
                className="card bg-white p-3 rounded-lg shadow-md hover:shadow-xl transition"
              >
                <div className="rounded overflow-hidden">
                  <img
                    className="w-full h-64 object-cover"
                    src={`${baseUrl}/uploads/${eachBook.uploadedImages[0]}`}
                    alt={eachBook.title}
                  />
                  <div className="px-3 py-4 text-left">
                    <div className="font-bold text-lg mb-2">
                      {eachBook.title}
                    </div>
                    <p className="text-gray-700 text-base">
                      ₹ {eachBook.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <h1 className="text-gray-600 mt-5 text-xl">No books found</h1>
        )}

        <div className="text-center mt-8">
          <button className="text-white bg-blue-500 py-2 px-6 rounded-md hover:bg-blue-700 transition">
            Explore more
          </button>
        </div>
      </div>

      {/* About Section */}
      <div className="about-section grid grid-cols-1 lg:grid-cols-2 gap-6 py-10 px-5 md:px-20 items-center">
        <div className="text-content order-2 lg:order-1">
          <h3 className="text-center text-xl md:text-2xl text-blue-600">
            FEATURED AUTHORS
          </h3>
          <h2 className="text-center text-3xl md:text-4xl font-semibold mt-2">
            Captivates with every word
          </h2>
          <p className="text-start mt-5 font-medium text-gray-700 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Est minus
            commodi vitae odio dolor soluta facere repellendus sit molestiae,
            unde accusantium error esse quo, laboriosam voluptatum possimus
            dicta. Ea, voluptatum. Iusto incidunt, recusandae voluptatibus fugit,
            eaque illum modi minus accusamus eveniet veniam iste obcaecati
            doloremque veritatis repellat tenetur id magni reiciendis vitae quae
            deserunt? Fugiat necessitatibus cum repellat nesciunt veniam?
          </p>
          <p className="text-start mt-7 font-medium text-gray-700 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque nemo
            ea facilis voluptates autem, alias eaque hic, quidem accusantium
            beatae ex tempore cupiditate dolore possimus earum, et obcaecati
            minus pariatur? Beatae numquam, perferendis modi aliquid ex fugit
            eius, ea ducimus illum delectus, obcaecati nulla nesciunt similique
            iusto. Illo officiis assumenda itaque autem, voluptate debitis
            consequuntur recusandae repellat cupiditate, rerum aliquam.
          </p>
        </div>

        <div className="img-content order-1 lg:order-2 flex justify-center">
          <img
            className="rounded-2xl w-full max-w-md object-cover"
            src="https://thumbs.dreamstime.com/b/portrait-male-african-american-professional-possibly-business-executive-corporate-ceo-finance-attorney-lawyer-sales-stylish-155546880.jpg"
            alt="Author"
          />
        </div>
      </div>

      {/* Testimonials */}
      <div className="testinamial-section flex flex-col justify-center items-center py-10 px-6 md:px-40 bg-gray-50">
        <h3 className="text-lg md:text-2xl text-blue-600">Testimonials</h3>
        <h3 className="text-2xl md:text-3xl font-semibold mt-2 text-center">
          See What Others Are Saying
        </h3>
        <img
          className="w-40 h-40 md:w-56 md:h-56 rounded-full mt-6 object-cover shadow-md"
          src="https://media.istockphoto.com/id/1483473258/photo/smiling-young-woman-professional-in-formal-wear-with-arms-crossed-and-looking-at-camera.jpg?s=2048x2048&w=is&k=20&c=gLYLLRv5GX8mz5haKp_yhqa_kAMopZ_0a9nEMDD--xo="
          alt="Testimonial"
        />
        <h5 className="text-xl md:text-2xl mt-4 font-medium">
          Treesa Joseph
        </h5>
        <p className="text-start mt-4 font-medium text-gray-700 leading-relaxed text-sm md:text-base">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod ab
          praesentium ea, vel modi ullam quibusdam, ducimus, consectetur
          dignissimos similique nam accusamus facilis quo sit. Cupiditate minima
          fugiat ipsum earum. Magni exercitationem nemo ratione? Facilis officia
          at eum voluptatum qui numquam veniam odit fugit corrupti voluptas
          doloremque ratione nesciunt velit, voluptatibus recusandae. Nulla,
          dicta? Saepe quis fugit illo culpa reiciendis.
        </p>
      </div>
    </>
  );
};

export default Landing;
