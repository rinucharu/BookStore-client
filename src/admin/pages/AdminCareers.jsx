import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSideBar from "../components/AdminSideBar";
import {
  addNewJob,
  deleteJob,
  getAllJobs,
  viewApplicants,
} from "../../services/allApi";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { Card } from "flowbite-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { baseUrl } from "../../services/baseUrl";

const AdminCareers = () => {
  const [showPost, setShowPost] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [appicants, setApplicants] = useState([]);

  const [openModal, setOpenModal] = useState(false);

  const [jobDetails, setJobDetails] = useState({
    jobTitle: "",
    jobLocation: "",
    jobType: "",
    salary: "",
    qualification: "",
    experience: "",
    jobDescription: "",
  });

  useEffect(() => {
    loadJobs();
    loadApplicants();
  }, []);

  const loadJobs = async () => {
    let token = localStorage.getItem("token");

    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    let apiResponse = await getAllJobs(reqHeader);
    setJobs(apiResponse.data);
  };

  const addJob = async () => {
    if (
      jobDetails.jobTitle == "" ||
      jobDetails.jobLocation == "" ||
      jobDetails.jobType == "" ||
      jobDetails.salary == "" ||
      jobDetails.qualification == "" ||
      jobDetails.experience == "" ||
      jobDetails.jobDescription == ""
    ) {
      alert("please fill the form");
    } else {
      let token = localStorage.getItem("token");

      let reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      let apiResponse = await addNewJob(jobDetails, reqHeader);

      if (apiResponse.status == 201) {
        alert("successfully created");
        loadJobs();
      } else {
        alert("error oucured");
      }
      setOpenModal(false);
    }
  };

  const loadApplicants = async () => {
    let token = localStorage.getItem("token");

    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    let apiResponse = await viewApplicants(reqHeader);
    console.log(apiResponse);
    setApplicants(apiResponse.data);
  };

  const onDeleteClick = async (id) => {
    let token = localStorage.getItem("token");

    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    let apiResponse = await deleteJob(id, reqHeader);
    console.log(apiResponse);
    if (apiResponse.status == 200) {
      alert("successfullt deletd");
      loadJobs();
    } else {
      alert("Error Occured");
    }
  };
  return (
    <div>
      <AdminHeader />

      <div className="grid grid-cols-[1fr_5fr]">
        <div>
          <AdminSideBar />
        </div>
        <div className="">
          <h1 className="text-center text-2xl mt-4 fond-bold">Careers</h1>

          <div className="flex justify-center gap-4 my-5">
            <button
              onClick={() => setShowPost(true)}
              className="border p-2 cursor-pointer"
            >
              Job post
            </button>
            <button
              onClick={() => setShowPost(false)}
              className="border p-2 cursor-pointer"
            >
              View Applicant
            </button>
          </div>

          {showPost ? (
            <div className="mx-10 pt-4">
              <div className="flex justify-between">
                <div>
                  <input
                    className="p-2 border-gray-600 border rounded"
                    type="text"
                    placeholder="Search by title"
                  />
                  <button className="p-2 bg-blue-600 text-white border mx-1 rounded">
                    Search
                  </button>
                </div>
                <div>
                  <button
                    onClick={() => setOpenModal(true)}
                    className="p-2 bg-green-600 text-white"
                  >
                    ADD JOB+
                  </button>

                  {/* job modals */}

                  <Modal
                    className="mx-100 h-full p-10 rounded"
                    show={openModal}
                    onClose={() => setOpenModal(false)}
                  >
                    <ModalHeader className="text-white text-3xl rounded bg-blue-950 p-3">
                      <span className="text-white text-3xl">
                        Application Form
                      </span>
                    </ModalHeader>
                    <ModalBody className="p-7">
                      <div className="space-y-6">
                        <div className="mt-1">
                          <input
                            onChange={(e) =>
                              setJobDetails({
                                ...jobDetails,
                                jobTitle: e.target.value,
                              })
                            }
                            value={jobDetails?.jobTitle}
                            type="text"
                            placeholder="Job Title"
                            className="w-full bg-white p-2 text-black rounded border"
                          />
                        </div>

                        <div className="mt-3">
                          <input
                            onChange={(e) =>
                              setJobDetails({
                                ...jobDetails,
                                jobLocation: e.target.value,
                              })
                            }
                            value={jobDetails?.jobLocation}
                            type="text"
                            placeholder="Location"
                            className="w-full bg-white p-2 text-black rounded border"
                          />
                        </div>

                        <div className="mt-3">
                          <input
                            onChange={(e) =>
                              setJobDetails({
                                ...jobDetails,
                                jobType: e.target.value,
                              })
                            }
                            value={jobDetails?.jobType}
                            type="text"
                            placeholder="Job Type"
                            className="w-full bg-white p-2 text-black rounded border"
                          />
                        </div>

                        <div className="mt-3">
                          <input
                            onChange={(e) =>
                              setJobDetails({
                                ...jobDetails,
                                salary: e.target.value,
                              })
                            }
                            value={jobDetails?.salary}
                            type="text"
                            placeholder="Salary"
                            className="w-full bg-white p-2 text-black rounded border"
                          />
                        </div>

                        <div className="mt-3">
                          <input
                            onChange={(e) =>
                              setJobDetails({
                                ...jobDetails,
                                qualification: e.target.value,
                              })
                            }
                            value={jobDetails?.qualification}
                            type="text"
                            placeholder="Qualification"
                            className="w-full bg-white p-2 text-black rounded border"
                          />
                        </div>

                        <div className="mt-3">
                          <input
                            onChange={(e) =>
                              setJobDetails({
                                ...jobDetails,
                                experience: e.target.value,
                              })
                            }
                            value={jobDetails?.experience}
                            type="text"
                            placeholder="Experience"
                            className="w-full bg-white p-2 text-black rounded border"
                          />
                        </div>

                        <div className="mt-3">
                          <textarea
                            onChange={(e) =>
                              setJobDetails({
                                ...jobDetails,
                                jobDescription: e.target.value,
                              })
                            }
                            value={jobDetails?.jobDescription}
                            type="text"
                            placeholder="Description"
                            className="w-full bg-white p-2 text-black rounded border"
                          />
                        </div>
                      </div>
                    </ModalBody>
                    <ModalFooter className="p-3 flex justify-end gap-4">
                      <buttton className="bg-red-600 text-white p-2 px-4 rounded font-bold">
                        Reset
                      </buttton>
                      <buttton
                        onClick={addJob}
                        className="bg-green-600 text-white px-4 p-2 rounded font-bold"
                      >
                        Add
                      </buttton>
                    </ModalFooter>
                  </Modal>
                </div>
              </div>

              {jobs?.length > 0 ? (
                <div className="flex flex-wrap flex-row justify-evenly gap-4 my-5">
                  {jobs?.map((eachJobs) => (
                    <div className="bg-white p-3 rounded shadow-md  ">
                      {/* card */}
                      <div className="max-w-sm border-0">
                        <div className="flex justify-between">
                          <h1 className="text-3xl font-bold">
                            {eachJobs.jobTitle}
                          </h1>
                          <FontAwesomeIcon
                            onClick={() => onDeleteClick(eachJobs._id)}
                            className="font-bold cursor-pointer"
                            icon={faTrash}
                          />
                        </div>
                        <hr />
                        <div className="">
                          <p className="font-medium p-2">
                            Location: {eachJobs.jobLocation}
                          </p>
                          <p className="font-medium p-2">
                            Job Type: {eachJobs.jobType}
                          </p>
                          <p className="font-medium p-2">
                            Slary: {eachJobs.salary}
                          </p>
                          <p className="font-medium p-2">
                            Qualification: {eachJobs.qualification}
                          </p>
                          <p className="font-medium p-2">
                            Description: {eachJobs.jobDescription}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <h1>Noo Jobs Found</h1>
              )}
            </div>
          ) : (
            <div className="mx-10">
              <table style={{ width: "75vw" }} className="border w-100">
                <thead className="bg-gray-500 p-2">
                  <th>Sl</th>
                  <th>Job title</th>
                  <th>Qualification</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Cover Letter</th>
                  <th>Resume</th>
                </thead>

                {appicants?.length > 0 ? (
                  <tbody>
                    {appicants?.map((eachApplicant, index) => (
                      <tr>
                        <td>{index + 1}</td>
                        <td>{eachApplicant.JobTitle}</td>
                        <td>{eachApplicant.qualification}</td>
                        <td>{eachApplicant.email}</td>
                        <td>{eachApplicant.phone}</td>
                        <td>{eachApplicant.coverLetter}</td>
                        <td>
                          <a
                            href={`${baseUrl}/uploads/${eachApplicant.resume}`}
                          >
                            resume
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                ) : (
                  <h1>No Applicants</h1>
                )}
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminCareers;
