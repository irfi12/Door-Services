import React, { useState } from "react";
import { Fade } from "react-awesome-reveal";

const Join_Worker = () => {
  const [isChecked, setIsChecked] = useState(false);

  const handleClick = (e) => {
    setIsChecked(e.target.checked);
    console.log("Checkbox is now:", e.target.checked ? "Checked" : "Unchecked");
  };

  return (
    <div className="min-h-screen p-6 bg-gray-200 flex items-center justify-center">
      <Fade
        direction="up"
        triggerOnce
        fraction={0.1}
        className="w-full max-w-4xl"
      >
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl space-y-6">
          <div className="text-center mb-4">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Join as a Worker
            </h1>
            <p className="text-gray-500">
              Create your professional profile and start connecting <br />
              with customers who need your skills.
            </p>
          </div>
          <h1 className="text-2xl md:text-3xl font-semibold text-center md:text-left">
            Create Your Profile
          </h1>
          <div className="flex flex-col md:flex-row mt-10 gap-10 justify-between">
            <div className="space-y-6 flex-1 min-w-0">
              <Fade direction="up" delay={100} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-sans font-semibold">Full Name</h2>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full border px-5 py-2 mt-2 border-gray-400 rounded"
                  />
                </div>
              </Fade>
              <Fade direction="up" delay={200} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-sans font-semibold">Phone Number</h2>
                  <input
                    type="text"
                    placeholder="Enter your phone number"
                    className="w-full border px-5 py-2 mt-2 border-gray-400 rounded"
                  />
                </div>
              </Fade>
              <Fade direction="up" delay={300} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-sans font-semibold">
                    Professional Tittle
                  </h2>
                  <input
                    type="text"
                    placeholder="e.g, Licensced Electrician, Math Tutor"
                    className="w-full border px-5 py-2 mt-2 border-gray-400 rounded"
                  />
                </div>
              </Fade>
              <Fade direction="up" delay={300} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-sans font-semibold">Hourly Rate ($)</h2>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full border px-5 py-2 mt-2 border-gray-400 rounded"
                  />
                </div>
              </Fade>
            </div>

            {/* Right Column */}
            <div className="space-y-6 flex-1 min-w-0">
              <Fade direction="up" delay={400} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-sans font-semibold">Email Address</h2>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full border px-5 py-2 mt-2 border-gray-400 rounded"
                  />
                </div>
              </Fade>

              <Fade direction="up" delay={500} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-sans font-semibold">Location</h2>
                  <select className="w-full border px-5 py-2 mt-2 border-gray-400 rounded">
                    <option value="">Select city ,State</option>
                    <option value="islamabad">Islamabad</option>
                    <option value="lahore">Lahore</option>
                    <option value="peshawar">Peshawar</option>
                    <option value="karachi">Karachi</option>
                  </select>
                </div>
              </Fade>

              <Fade direction="up" delay={600} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-sans font-semibold">
                    Year of Experience
                  </h2>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full border px-5 py-2 mt-2 border-gray-400 rounded"
                  />
                </div>
              </Fade>
              <Fade direction="up" delay={600} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-sans font-semibold">
                    Profile Image URL (Optional)
                  </h2>
                  <input
                    type="URL"
                    placeholder="https:/example.com/your-photo.jpg"
                    className="w-full border px-5 py-2 mt-2 border-gray-400 rounded"
                  />
                </div>
              </Fade>
            </div>
          </div>

          <Fade direction="up" delay={600} triggerOnce fraction={0.1}>
            <div className="flex flex-col space-y-4">
              {/* Heading */}
              <h2 className="font-sans font-semibold">Select Your Offer</h2>

              {/* Select + Button Row */}
              <div className="flex items-center space-x-4">
                <select className="flex-1 border py-2 px-3 border-gray-400 rounded">
                  <option value="">Select a service</option>
                  <option value="plumber">Plumber</option>
                  <option value="carpenter">Carpenter</option>
                  <option value="tutor">Professional</option>
                  <option value="electrician">Electrician</option>
                </select>

                <button className="text-3xl w-10 h-10 flex items-center justify-center border hover:bg-red-500 cursor-pointer rounded">
                  +
                </button>
              </div>
            </div>
          </Fade>

          {/* Project Description */}
          <Fade direction="up" delay={700} triggerOnce fraction={0.1}>
            <div>
              <h2 className="font-sans font-semibold">Professional Bio</h2>
              <textarea
                placeholder="Tell customers about your experience, specialities, and what makes you unique..."
                className="w-full h-32 border px-5 py-2 mt-2 border-gray-400 rounded resize-none"
              ></textarea>
            </div>

            {/* Custom Checkbox with logics */}
            <div
              className="mt-4 flex items-center space-x-2 cursor-pointer"
              onClick={() => setIsChecked(!isChecked)}
            >
              {/* Hidden native checkbox */}
              <input
                type="checkbox"
                checked={isChecked}
                onChange={handleClick}
                className="hidden"
              />
              <div
                className={`w-5 h-5 flex items-center justify-center border rounded-sm transition-all duration-200 ${
                  isChecked ? "bg-red-600 border-red-600" : "border-gray-400"
                }`}
              >
                {isChecked && (
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>

              <span className="text-sm font-semibold">
                I am currently available for new projects
              </span>
            </div>
          </Fade>

          {/* worker Button */}
          <Fade direction="up" delay={800} triggerOnce fraction={0.1}>
            <div className="text-center">
              <button className="bg-red-500 cursor-pointer hover:bg-red-600 text-white py-3 px-6 md:px-12 rounded w-full md:w-auto">
                Create Worker Profile
              </button>
            </div>
          </Fade>
        </div>
      </Fade>
    </div>
  );
};

export default Join_Worker;
