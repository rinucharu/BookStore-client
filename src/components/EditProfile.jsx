import React, { useEffect } from "react";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { useState } from "react";
import { updateProfile } from "../services/allApi";

const EditProfile = () => {
  const [openModal, setOpenModal] = useState(false);
  const [userDetails, setUserDetails] = useState({});
  const [pswd, setPswd] = useState("");
  const [repPswd, setRepPswd] = useState("");
  const [preview, setPreview] = useState("");
  const [token, setToken] = useState("");
  const [id, setId] = useState("");

  useEffect(() => {
    let user = JSON.parse(localStorage.getItem("user"));
    setId(user._id);
    if (user) {
      setUserDetails(user);
    }

    let token1 = localStorage.getItem("token");
    setToken(token1);
  }, []);

  const handleFileChange = (file) => {
    console.log(file);
    setUserDetails({ ...userDetails, profile: file });
    let url = URL.createObjectURL(file);
    setPreview(url);
  };

  const handleSave = async () => {
    setUserDetails({ ...userDetails, password: pswd });
    if (pswd == repPswd) {
      // proceed api call

      let reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      if (preview) {
        // proceed as formData

        let reqBody = new FormData();
        for (let key in userDetails) {
          reqBody.append(key, userDetails[key]);
        }

        let apiResponse = await updateProfile(reqBody, reqHeader, id);
        console.log(apiResponse);
      } else {
        // proceed as normal data

        let { bio, email, password, profile, userName } = userDetails;

        let apiResponse = await updateProfile(
          { bio, email, password, profile, userName },
          reqHeader,
          id
        );
        console.log(apiResponse);
      }
    } else {
      alert("password missmatched");
    }
  };

  return (
    <>
      <Button
        className="bg-black p-2 rounded text-white font-medium"
        onClick={() => setOpenModal(true)}
      >
        Edit Profile
      </Button>
      <Modal
        className="mx-100 p-5"
        show={openModal}
        onClose={() => setOpenModal(false)}
      >
        <ModalHeader>
          <h1 className="text-center text-3xl font-bold">Edit Profile</h1>
        </ModalHeader>
        <ModalBody>
          <div className="mx-40">
            <label htmlFor="img">
              <input
                onChange={(e) => handleFileChange(e.target.files[0])}
                style={{ display: "none" }}
                type="file"
                name=""
                id="img"
                accept="image/png,image/jpeg,image/jpg"
              />
              {preview ? (
                <img src={preview} alt="" />
              ) : (
                <img
                  // style={{ width: "200px" }}
                  className="w-50"
                  src="https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg"
                  alt=""
                />
              )}
            </label>

            <div className="mt-3">
              <input
                onChange={(e) =>
                  setUserDetails({ ...userDetails, userName: e.target.value })
                }
                value={userDetails?.userName}
                type="text"
                className="bg-black text-white p-3 rounded w-100"
                placeholder="Name"
              />
            </div>

            <div className="mt-3">
              <input
                onChange={(e) =>
                  setUserDetails({ ...userDetails, email: e.target.value })
                }
                value={userDetails?.email}
                type="text"
                className="bg-black text-white p-3 rounded w-100"
                placeholder="Email"
              />
            </div>

            <div className="mt-3">
              <input
                onChange={(e) => setPswd(e.target.value)}
                value={userDetails?.password}
                type="password"
                className="bg-black text-white p-3 rounded w-100"
                placeholder="New Password"
              />
            </div>

            <div className="mt-3">
              <input
                onChange={(e) => setRepPswd(e.target.value)}
                value={userDetails?.password}
                type="password"
                className="bg-black text-white p-3 rounded w-100"
                placeholder="New Password"
              />
            </div>

            <div className="mt-3">
              <textarea
                onChange={(e) =>
                  setUserDetails({ ...userDetails, bio: e.target.value })
                }
                value={userDetails?.bio}
                type="text"
                className="bg-black text-white p-3 rounded w-100"
                placeholder="Bio"
              />
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button className="bg-black p-2 mx-5" onClick={handleSave}>
            Save Changes
          </Button>
          <Button
            className="bg-gray-600 p-2"
            color="alternative"
            onClick={() => setOpenModal(false)}
          >
            Decline
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default EditProfile;
