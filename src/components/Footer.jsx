import React from "react";
import {
  faInstagram,
  faXTwitter,
  faFacebook,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Footer = () => {
  return (
    <>
      {/* Main footer section */}
      <footer className="bg-blue-950 w-full text-white px-6 py-10 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* About Section */}
          <div className="text-start">
            <h1 className="text-2xl font-semibold pb-3 border-b border-blue-800 inline-block">
              About Us
            </h1>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed mt-3">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur
              ab aut voluptatem sapiente, unde quis quam tempora velit enim
              deleniti dolores ad, odit placeat nesciunt, possimus eius commodi
              aliquam incidunt.
            </p>
          </div>

          {/* Newsletter Section */}
          <div className="text-start">
            <h1 className="text-2xl font-semibold pb-3 border-b border-blue-800 inline-block">
              Newsletter
            </h1>
            <p className="text-gray-300 mt-3 text-sm md:text-base">
              Stay updated with our latest trends
            </p>
            <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <input
                type="text"
                placeholder="Enter your email..."
                className="w-full sm:w-auto flex-1 bg-white text-gray-700 py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded-md w-full sm:w-auto">
                Subscribe
              </button>
            </div>
          </div>

          {/* Follow Us Section */}
          <div className="text-start">
            <h1 className="text-2xl font-semibold pb-3 border-b border-blue-800 inline-block">
              Follow Us
            </h1>
            <p className="text-gray-300 mt-3 text-sm md:text-base">
              Let us be social
            </p>
            <div className="flex items-center gap-5 text-2xl mt-4">
              <a
                href="#"
                className="hover:text-pink-500 transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faInstagram} />
              </a>
              <a
                href="#"
                className="hover:text-sky-400 transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faXTwitter} />
              </a>
              <a
                href="#"
                className="hover:text-blue-500 transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faFacebook} />
              </a>
              <a
                href="#"
                className="hover:text-blue-400 transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Bottom copyright bar */}
      <div className="text-center bg-black text-gray-300 py-4 text-sm md:text-base">
        Copyright © {new Date().getFullYear()} All rights reserved | This
        website is made with ❤️ by <span className="font-semibold">Charu</span>
      </div>
    </>
  );
};

export default Footer;
