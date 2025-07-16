import React from "react";
import { Fade } from "react-awesome-reveal";

const Get_Started = () => {
  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-10 bg-gray-200 flex items-center justify-center">
      <Fade direction="up" triggerOnce fraction={0.1}>
        <div className="bg-white p-4 sm:p-6 md:p-10 lg:p-16 rounded-lg shadow-2xl space-y-6 w-full max-w-screen-2xl">
          <div className="text-center mb-4">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Get Started Today</h1>
            <p className="text-gray-500">
              Ready to find the perfect professional for your project? Get started now.
            </p>
          </div>

          {/* Form Rows */}
          <div className="flex flex-col md:flex-row mt-10 md:mt-16 gap-10">
            {/* Left Column */}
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
                  <h2 className="font-sans font-semibold">Location</h2>
                  <input
                    type="text"
                    placeholder="Enter your location"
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
                  <h2 className="font-sans font-semibold">Service Needed</h2>
                  <select className="w-full border px-5 py-2 mt-2 border-gray-400 rounded">
                    <option value="">Select a service</option>
                    <option value="electrician">Electrician</option>
                    <option value="plumber">Plumber</option>
                    <option value="tutor">Tutor</option>
                    <option value="carpenter">Carpenter</option>
                  </select>
                </div>
              </Fade>

              <Fade direction="up" delay={600} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-sans font-semibold">Urgency</h2>
                  <select className="w-full border px-5 py-2 mt-2 border-gray-400 rounded">
                    <option value="">Select urgency</option>
                    <option value="immediate">Immediate</option>
                    <option value="week">Within a week</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>
              </Fade>
            </div>
          </div>

          {/* Description Field */}
          <Fade direction="up" delay={700} triggerOnce fraction={0.1}>
            <div>
              <h2 className="font-sans font-semibold">Project Description</h2>
              <textarea
                placeholder="Describe your project here..."
                className="w-full h-32 border px-5 py-2 mt-2 border-gray-400 rounded resize-none"
              ></textarea>
            </div>
          </Fade>

          {/* Submit Button */}
          <Fade direction="up" delay={800} triggerOnce fraction={0.1}>
            <div className="text-center">
              <button className="bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded w-full sm:w-auto">
                Submit Request
              </button>
            </div>
          </Fade>
        </div>
      </Fade>
    </div>
  );
};

export default Get_Started;
