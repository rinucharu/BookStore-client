import React from "react";
import Header from "../components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

const Contacts = () => {
  return (
    <>
      <Header />
      <div className="contact-page text-center px-20 py-10">
        <h2 className="font-medium text-4xl mb-4">Contacts</h2>
        <p className="font-medium">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repellendus
          assumenda voluptates odit incidunt laudantium! Odio, dolores dicta
          quaerat quos unde delectus et nesciunt magnam illo, voluptatum animi
          molestias in neque? Nesciunt obcaecati dicta reprehenderit voluptatem
          corporis ipsum vitae repellendus placeat, sunt ex nam error facere.
          Neque ab eius quidem! Ullam ipsum temporibus saepe in quibusdam,
          commodi doloribus repudiandae enim vel.
        </p>
      </div>

      <div className="location grid grid-cols-3 gap-10 px-30">
        <div className="flex text-2xl gap-2">
          <FontAwesomeIcon
            icon={faLocationDot}
            className="border-none bg-blue-50 p-2"
            style={{ borderRadius: "50%" }}
          />
          <h3>
            1123 main street,apt 4B <br />
            AnyTown,Ca 7983467
          </h3>
        </div>
        <div className="flex text-2xl gap-2">
          <FontAwesomeIcon
            icon={faPhone}
            className="border-none bg-blue-50 p-2"
            style={{ borderRadius: "50%" }}
          />
          <h3>+91 056700746</h3>
        </div>
        <div className="flex text-2xl gap-2">
          <FontAwesomeIcon
            icon={faEnvelope}
            className="border-none bg-blue-50 p-2"
            style={{ borderRadius: "50%" }}
          />
          <h3>Bookstore@gmail.com</h3>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-14 px-25 py-10">
        <div className="msg-content bg-gray-200 p-5">
          <form>
            <h3 className="text-center text-2xl mb-5">Send a Messege</h3>
            <div className="mb-3">
              <input
                placeholder="Name"
                class="p-2 rounded placeholder-gray-600 bg-white w-full"
                type="text"
              ></input>
            </div>

            <div className="mb-3">
              <input
                placeholder="Email ID"
                class="p-2 rounded placeholder-gray-600 bg-white w-full"
                type="text"
              ></input>
            </div>

            <div className="mb-3">
              <textarea
                class="p-2 rounded placeholder-gray-600 bg-white w-full"
                placeholder="Message"
                rows="6"
              ></textarea>
            </div>

            <div className="mb-3">
              <button className="bg-black p-3 w-full text-white">Send</button>
            </div>
          </form>
        </div>
        <div className="location-content">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126271.9118621797!2d76.8418787315378!3d8.499646838106303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bbb805bbcd47%3A0x15439fab5c5c81cb!2sThiruvananthapuram%2C%20Kerala!5e0!3m2!1sen!2sin!4v1758255624630!5m2!1sen!2sin"
            width="600"
            height="450"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </>
  );
};

export default Contacts;
