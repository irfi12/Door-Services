import React from "react";
import { CameraIcon, PersonStandingIcon } from "lucide-react";
import { Fade } from 'react-awesome-reveal';
import {useNavigate } from "react-router-dom";

const Profile = () => {
  const navigation=useNavigate();
  return (
    <div className="bg-gray-200 p-10 min-h-screen">
      <Fade direction="up" triggerOnce fraction={0.1}>
        <h1 className="ml-40 mt-10 text-3xl font-sans font-semibold mb-2">
          My Profile
        </h1>
        <span className="ml-40 text-gray-600">
          Manage your personal information and preferences
        </span>
      </Fade>

      <div className="flex space-x-7">
        {/* Left Section - Profile Card */}
        <Fade direction="up" triggerOnce fraction={0.1}>
          <div className="bg-white w-[20rem] h-[30rem] ml-40 mt-7 rounded-xl shadow p-6">
            <div className="flex items-center space-x-2 mb-6">
              <CameraIcon className="text-red-600" />
              <h2 className="font-bold text-xl">Profile Picture</h2>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <div className="bg-red-600 text-white text-2xl font-bold rounded-full w-36 h-36 flex items-center justify-center">
                Js
              </div>
              <span className="text-lg font-bold text-gray-800">John Smith</span>
              <span>@johnsmith</span>
            </div>
          </div>
        </Fade>

        {/* Right Section - Information Form */}
        <Fade direction="up" triggerOnce fraction={0.1}>
          <div className="bg-white w-[50rem] h-auto mt-7 rounded-xl shadow p-6 space-y-6">
            <div className="flex items-center space-x-2 mb-6">
              <PersonStandingIcon className="text-red-600" />
              <h2 className="font-bold text-2xl">Personal Information</h2>
            </div>

            <div className="flex justify-between">
              <div>
                <div>
                  <h2 className="font-sans font-semibold">Full Name</h2>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className=" border mt-2 px-20 py-2 mb-5 border-gray-300 rounded"
                  />
                </div>
                <div>
                  <h2 className="font-sans font-semibold">Phone Number</h2>
                  <input
                    type="text"
                    placeholder="Enter your phone number"
                    className="border mt-2 px-20 py-2 mb-5 border-gray-300 rounded"
                  />
                </div>
              </div>
              <div>
                <div>
                  <h2 className="font-sans font-semibold">Location</h2>
                  <input
                    type="text"
                    placeholder="Enter your location"
                    className="border mt-2 px-20 py-2 mb-5 border-gray-300 rounded"
                  />
                </div>
                <div>
                  <h2 className="font-sans font-semibold">Email Address</h2>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="border mt-2 px-20 py-2 mb-5 border-gray-300 rounded"
                  />
                </div>
              </div>
            </div>

            {/* Bio Description */}
            <div>
              <h2 className="font-sans font-semibold">Bio</h2>
              <textarea
                placeholder="Describe your bio here..."
                className="w-full h-32 border px-5 py-2 mt-2 border-gray-400 rounded resize-none"
              ></textarea>
            </div>
          </div>
        </Fade>
      </div>

      {/* Profile Stats Section */}
      <Fade direction="up" triggerOnce fraction={0.1}>
        <div className="bg-white p-9 mt-6 h-45 rounded-xl ml-40 mr-53">
          <h1 className="text-3xl font-sans font-semibold">Profile Stats</h1>
          <div className="flex justify-center mt-5 space-x-80">
            <div className="text-center">
              <h1 className="text-3xl text-red-600 font-bold mb-2">2</h1>
              <span className="text-gray-500 text-xl">Service Request</span>
            </div>
            <div className="text-center">
              <h1 className="text-3xl text-red-600 font-bold mb-2">5</h1>
              <span className="text-gray-500 text-xl">Reviews Given</span>
            </div>
            <div className="text-center">
              <h1 className="text-3xl text-red-600 font-bold mb-2">4.8</h1>
              <span className="text-gray-500 text-xl">Average Rating</span>
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-7">
          <button
            onClick={() => navigation("/user-dashboard")}
            className="px-6 cursor-pointer py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            View User Dashboard
          </button>
        </div>
      </Fade>
    </div>
  );
};

export default Profile;
