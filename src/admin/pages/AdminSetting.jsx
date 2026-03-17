import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSideBar from "../components/AdminSideBar";
import { updateProfile } from "../../services/allApi";

const AdminSetting = () => {
  let user = localStorage.getItem("user");

  const [preview, setPreview] = useState("");

  const [id, setId] = useState("");

  let userDetails = JSON.parse(user);

  useEffect(() => {
    setId(userDetails._id);
  }, []);

  const [adminData, setAdminData] = useState({
    userName: userDetails.userName,
    email: userDetails.email,
    password: userDetails.password,
    cnfPswd: userDetails.password,
    profile: userDetails.profile,
    bio: userDetails.bio,
  });

  const onResetClick = () => {
    setAdminData({
      userName: "",
      email: userDetails.email,
      password: "",
      cnfPswd: "",
      profile: "",
      bio: userDetails.bio,
    });
  };

  const handleFileChange = (file) => {
    setPreview(URL.createObjectURL(file));
    setAdminData({...adminData,profile:file})
  };

  const onUpdateProfile = async () => {
    let reqBody = new FormData();
    reqBody.append("userName", adminData.userName);
    reqBody.append("email", adminData.email);
    reqBody.append("password", adminData.password);
    reqBody.append("profile", adminData.profile);
    reqBody.append("bio", adminData.bio);

    if (
      adminData.userName == "" ||
      adminData.password == "" ||
      adminData.cnfPswd == ""
    ) {
      alert("Please fill the form");
    } else {
      if (adminData.password == adminData.cnfPswd) {
        // proceed to api calll

        let token = localStorage.getItem("token");

        let reqHeader = {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        };

        let apiResponse = await updateProfile(reqBody, reqHeader, id);
        console.log(apiResponse)
        if (apiResponse.status == 200) {
          localStorage.setItem("user", JSON.stringify(apiResponse.data));
          alert("Successfully Updated");
        } else {
          alert(apiResponse.data.message);
        }
      } else {
        alert("passwaord missmatch");
      }
    }
  };

  return (
    <div>
      <AdminHeader />

      <div className="grid grid-cols-[1fr_5fr]">
        <div>
          <AdminSideBar />
        </div>
        <div>
          <h2 className="text-center text-3xl pt-6">Settings</h2>
          <div className="grid grid-cols-2 gap-10 mx-10 py-10">
            <div className="py-7">
              <p className="mb-10">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde
                eius modi neque odio velit voluptatem veniam pariatur harum,
                vel, nobis ad quis fuga possimus ullam mollitia officia
                voluptatum rerum nostrum. Neque dicta inventore distinctio
                laudantium minima praesentium perspiciatis? Molestias sapiente
                perferendis, optio quos fugit officiis a, aliquam necessitatibus
                molestiae illo in provident laboriosam earum veniam, dicta odio
                fugiat! Atque, architecto!
              </p>

              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Adipisci, eius quas. Culpa nemo exercitationem fugiat cupiditate
                illum impedit numquam repudiandae officia praesentium
                perspiciatis tenetur pariatur, nobis, magnam alias, quis
                explicabo. Adipisci, similique! Dicta porro perspiciatis velit
                omnis voluptas rem iusto tenetur fugit hic odio, laboriosam, quo
                quod placeat accusantium dolorem repellat illum dolore enim
                adipisci itaque quae. Cupiditate, repellat culpa!
              </p>
            </div>
            <div className="bg-blue-100 flex flex-col items-center justify-center gap-5 p-10 shadow-lg shadow-gray">
              <label htmlFor="inp">
                <input
                  accept="image/png,image/jpeg,image/jpg"
                  type="file"
                  name=""
                  id="inp"
                  style={{ display: "none" }}
                  onChange={(e) => handleFileChange(e.target.files[0])}
                  
                />

                {preview ? (
                  <img
                    className="w-30 rounded-full"
                    src={preview}
                    alt="profile"
                  />
                ) : (
                  <img
                    className="w-30 rounded-full"
                    src="https://static.vecteezy.com/system/resources/previews/021/548/095/original/default-profile-picture-avatar-user-avatar-icon-person-icon-head-icon-profile-picture-icons-default-anonymous-user-male-and-female-businessman-photo-placeholder-social-network-avatar-portrait-free-vector.jpg"
                    alt="profile"
                  />
                )}
              </label>

              <input
                onChange={(e) =>
                  setAdminData({ ...adminData, userName: e.target.value })
                }
                value={adminData.userName}
                type="text"
                placeholder="Full Name"
                className="bg-white w-100 p-2 rounded"
              />
              <input
                onChange={(e) =>
                  setAdminData({ ...adminData, password: e.target.value })
                }
                value={adminData.password}
                type="password"
                placeholder="password"
                className="bg-white w-100 p-2 rounded"
              />
              <input
                onChange={(e) =>
                  setAdminData({ ...adminData, cnfPswd: e.target.value })
                }
                value={adminData.cnfPswd}
                type="password"
                placeholder="Confirm Password"
                className="bg-white w-100 p-2 rounded"
              />
              <div className="btn  ">
                <button
                  onClick={onResetClick}
                  className="text-white bg-amber-600 py-2 px-5 rounded mx-2 w-50 hover:bg-white hover:text-black"
                  style={{ transition: "0.3s" }}
                >
                  Reset
                </button>
                <button
                  onClick={onUpdateProfile}
                  className="text-white bg-green-700 py-2 px-5 rounded w-50 hover:bg-white hover:text-black"
                  style={{ transition: "0.3s" }}
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSetting;
