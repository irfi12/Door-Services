import React from "react";
import { Fade } from "react-awesome-reveal";

const Get_Started = () => {
  return (
    <div className="min-h-screen p-6 bg-gray-200 flex items-center justify-center">
      <Fade direction="up" triggerOnce fraction={0.1}>
        <div className="bg-white p-8 rounded shadow-2xl  space-y-6">
          <div className="text-center mb-4">
            <h1 className="text-4xl font-bold mb-2">Get Started Today</h1>
            <p className="text-gray-500">
              Ready to find the perfect professional for your project? Get started now.
            </p>
          </div>
          <div className="flex flex-wrap mt-20 gap-10 justify-between">
            <div className="space-y-6 flex-1 min-w-[250px]">
              <Fade direction="up" delay={100} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-serif font-semibold">Full Name</h2>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full border px-5 py-2 mt-2 border-gray-400 rounded"
                  />
                </div>
              </Fade>
              <Fade direction="up" delay={200} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-serif font-semibold">Phone Number</h2>
                  <input
                    type="text"
                    placeholder="Enter your phone number"
                    className="w-full border px-5 py-2 mt-2 border-gray-400 rounded"
                  />
                </div>
              </Fade>
              <Fade direction="up" delay={300} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-serif font-semibold">Location</h2>
                  <input
                    type="text"
                    placeholder="Enter your location"
                    className="w-full border px-5 py-2 mt-2 border-gray-400 rounded"
                  />
                </div>
              </Fade>
            </div>

            {/* Right Column */}
            <div className="space-y-6 flex-1 min-w-[250px]">
              <Fade direction="up" delay={400} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-serif font-semibold">Email Address</h2>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full border px-5 py-2 mt-2 border-gray-400 rounded"
                  />
                </div>
              </Fade>

              {/* Service Needed Dropdown */}
              <Fade direction="up" delay={500} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-serif font-semibold">Service Needed</h2>
                  <select className="w-full border px-5 py-2 mt-2 border-gray-400 rounded">
                    <option value="">Select a service</option>
                    <option value="electrician">Electrician</option>
                    <option value="plumber">Plumber</option>
                    <option value="tutor">Tutor</option>
                    <option value="carpenter">Carpenter</option>
                  </select>
                </div>
              </Fade>

              {/* Urgency Dropdown */}
              <Fade direction="up" delay={600} triggerOnce fraction={0.1}>
                <div>
                  <h2 className="font-serif font-semibold">Urgency</h2>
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

          {/* Project Description */}
          <Fade direction="up" delay={700} triggerOnce fraction={0.1}>
            <div>
              <h2 className="font-serif font-semibold">Project Description</h2>
              <textarea
                placeholder="Describe your project here..."
                className="w-full h-32 border px-5 py-2 mt-2 border-gray-400 rounded resize-none"
              ></textarea>
            </div>
          </Fade>

          {/* Submit Button */}
          <Fade direction="up" delay={800} triggerOnce fraction={0.1}>
            <div className="text-center">
              <button className="bg-red-500 cursor-pointer hover:bg-red-600 text-white py-2 px-90 rounded">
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
