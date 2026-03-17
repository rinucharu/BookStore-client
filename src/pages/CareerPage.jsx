import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleXmark } from "@fortawesome/free-solid-svg-icons";
import Footer from "../components/Footer";
import { applyJob, getAllJobs } from "../services/allApi";

const CareerPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [applicantData, setApplicantData] = useState({
    fullName: "",
    JobTitle: "",
    qualification: "",
    email: "",
    phone: "",
    coverLetter: "",
    resume: "",
  });

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    let token = localStorage.getItem("token");
    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    let apiResponse = await getAllJobs(reqHeader);
    setJobs(apiResponse.data);
  };

  const showModalFn = (jobTitle) => {
    setApplicantData({ ...applicantData, JobTitle: jobTitle });
    setShowModal(true);
  };

  const onApplyClick = async () => {
    if (
      applicantData.JobTitle === "" ||
      applicantData.fullName === "" ||
      applicantData.email === "" ||
      applicantData.qualification === "" ||
      applicantData.phone === "" ||
      applicantData.resume === "" ||
      applicantData.coverLetter === ""
    ) {
      alert("please fill the form");
    } else {
      let token = localStorage.getItem("token");
      let reqHeader = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      };
      let reqBody = new FormData();

      for (let key in applicantData) {
        reqBody.append(key, applicantData[key]);
      }

      let apiResponse = await applyJob(reqBody, reqHeader);
      console.log(apiResponse);

      if (apiResponse.status === 201) {
        alert("successfully Applied");
      } else {
        alert("Error Occured");
      }

      setShowModal(false);
    }
  };

  return (
    <>
      <Header />

      {/* Career Section */}
      <div className="text-center px-5 md:px-20 lg:px-40">
        <h2 className="mt-5 text-3xl md:text-4xl font-semibold">Careers</h2>
        <p className="mt-5 text-gray-700 leading-relaxed text-sm md:text-base">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Facilis,
          possimus porro iusto impedit, quod magnam eaque ab, illum officiis id
          vitae quas eligendi numquam nisi. Dolorem accusantium odit commodi
          sapient Lorem ipsum, dolor sit amet consectetur adipisicing elit.
          Facilis, possimus porro iusto impedit, quod magnam eaque ab, illum
          officiis id vitae quas eligendi numquam nisi. Dolorem accusantium odit
          commodi sapiente.Lorem ipsum, dolor sit amet consectetur adipisicing
          elit. Facilis, possimus porro iusto impedit, quod magnam eaque ab,
          illum officiis id vitae quas eligendi numquam nisi. Dolorem
          accusantium odit commodi sapiente?
        </p>
      </div>

      {/* Job Search */}
      <h2 className="mt-10 ms-5 md:ms-20 text-xl md:text-2xl">
        Current openings ...
      </h2>
      <div className="text-center mt-10 px-5">
        <input
          className="p-3 w-full md:w-1/2 border border-gray-400 rounded mb-3 md:mb-0"
          type="text"
          placeholder="Search By Title"
        />
        <button className="p-3 text-white bg-green-900 rounded w-full md:w-auto md:ms-2">
          Search
        </button>
      </div>

      {/* Job List */}
      {jobs?.length > 0 ? (
        <div className="mx-5 md:mx-20 lg:mx-40 py-6 space-y-6">
          {jobs?.map((eachJob, index) => (
            <div
              key={index}
              className="p-5 shadow-gray-400 shadow-md rounded bg-white"
            >
              <div className="grid grid-cols-1 md:grid-cols-[8fr_1fr] items-center">
                <div>
                  <h1 className="text-xl font-medium">{eachJob.jobTitle}</h1>
                  <hr className="border-gray-300 mt-3" />
                </div>
                <div className="text-end mt-3 md:mt-0">
                  <button
                    onClick={() => showModalFn(eachJob.jobTitle)}
                    className="border px-6 py-2 bg-blue-500 text-white rounded"
                  >
                    Apply
                  </button>
                </div>
              </div>

              <Link to="/" className="block mt-6 text-blue-600 text-sm md:text-base">
                {eachJob.jobLocation}
              </Link>
              <h2 className="mt-3 text-sm md:text-base">
                Job Type : {eachJob.jobType}
              </h2>
              <h2 className="mt-3 text-sm md:text-base">
                Salary : {eachJob.salary}
              </h2>
              <h2 className="mt-3 text-sm md:text-base">
                Qualification : {eachJob.qualification}
              </h2>
              <h2 className="mt-3 text-sm md:text-base">
                Experience : {eachJob.experience}
              </h2>
              <p className="mt-3 text-gray-700 text-sm md:text-base">
                Description : {eachJob.jobDescription}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <h1 className="text-center text-gray-500 mt-10">No Jobs Found</h1>
      )}

      {/* Application Modal */}
      {showModal ? (
        <div
          open={showModal}
          onClose={() => setShowModal(false)}
          className="relative z-10"
        >
          <div className="fixed inset-0 bg-gray-900/50 transition-opacity" />

          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-end justify-center p-4 sm:items-center sm:p-0">
              <div className="w-full max-w-2xl mx-auto">
                <div className="flex justify-between bg-gray-800 p-4 rounded-t-lg">
                  <h2 className="text-white text-lg md:text-xl">
                    Application form
                  </h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-white"
                  >
                    <FontAwesomeIcon
                      icon={faCircleXmark}
                      className="text-2xl hover:text-red-500"
                    />
                  </button>
                </div>

                <div className="bg-white p-4 rounded-b-lg">
                  <div className="flex flex-col md:flex-row justify-evenly gap-4">
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          fullName: e.target.value,
                        })
                      }
                      value={applicantData.fullName}
                      className="mt-2 p-2 border rounded w-full md:w-1/2"
                      type="text"
                      placeholder="Full Name :"
                    />
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          qualification: e.target.value,
                        })
                      }
                      value={applicantData.qualification}
                      className="mt-2 p-2 border rounded w-full md:w-1/2"
                      type="text"
                      placeholder="Qualification :"
                    />
                  </div>

                  <div className="flex flex-col md:flex-row justify-evenly gap-4">
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          email: e.target.value,
                        })
                      }
                      value={applicantData.email}
                      className="mt-2 p-2 border rounded w-full md:w-1/2"
                      type="text"
                      placeholder="Email id : "
                    />
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          phone: e.target.value,
                        })
                      }
                      value={applicantData.phone}
                      className="mt-2 p-2 border rounded w-full md:w-1/2"
                      type="text"
                      placeholder="Phone Number :"
                    />
                  </div>

                  <textarea
                    onChange={(e) =>
                      setApplicantData({
                        ...applicantData,
                        coverLetter: e.target.value,
                      })
                    }
                    value={applicantData.coverLetter}
                    placeholder="Cover Letter"
                    className="mt-4 w-full border p-3 rounded"
                  ></textarea>

                  <div className="mt-4 text-blue-600 text-sm md:text-base">
                    <label htmlFor="">Resume: </label>
                    <input
                      type="file"
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          resume: e.target.files[0],
                        })
                      }
                    />
                  </div>
                </div>

                <div className="bg-gray-300 flex flex-col md:flex-row justify-end gap-4 p-3 rounded-b-lg">
                  <button
                    onClick={onApplyClick}
                    className="bg-amber-600 rounded p-2 font-medium text-white hover:bg-amber-700 transition"
                  >
                    Submit
                  </button>
                  <button className="bg-blue-600 p-2 rounded font-medium text-white hover:bg-blue-700 transition">
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}

   
    </>
  );
};

export default CareerPage;
