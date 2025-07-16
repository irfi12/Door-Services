import React from "react";
import { Search, MapPin } from "lucide-react";
import { Fade } from "react-awesome-reveal";
import { useNavigate } from "react-router-dom";

const Body = () => {

  const Navigate= useNavigate();
  const handle_Click=()=>{
    Navigate('/join as worker')
  }
  return (
    <div>
      <Fade direction="up" triggerOnce fraction={0.1}>
        <div className="bg-[#860d0d]  text-white p-8 text-center mt-5">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 mt-8">
              Find Professional Workers
            </h1>
            <h1 className="text-3xl md:text-4xl font-bold  mb-6">For Every Job</h1>

            <p className="text-lg mb-10">
              Connect with skilled professionals for construction, electrical,
              plumbing, education, and more. Quality work, trusted professionals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-15">
              <button onClick={handle_Click} className="bg-red-500 hover:bg-red-600 cursor-pointer text-white font-bold py-3 px-6 rounded-lg">
                Find Workers
              </button>
              <button className="bg-white cursor-pointer hover:bg-gray-100 text-gray-800 font-bold py-3 px-6 rounded-lg">
                Join as Worker
              </button>
            </div>
          </div>
        </div>
      </Fade>

      {/**Professional Card */}
      <Fade direction="up" triggerOnce fraction={0.1}>
        <div className="bg-gray-200 p-4 md:p-8 flex items-center justify-center">
          <div className="bg-white w-full max-w-4xl p-6 md:p-9 rounded-2xl shadow-md text-center">
            <h1 className="text-2xl font-bold">Find the Right Professional</h1>
            <div className="mt-6">
              <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                <div className="relative w-full md:w-[250px]">
                  {/**Search from lucid icon*/}
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="What service do you need"
                    className="pl-10 pr-3 py-2 border border-gray-400 rounded w-full text-sm"
                  />
                </div>

                {/* Location from lucid icon*/}
                <div className="relative w-full md:w-[250px]">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Enter your location"
                    className="pl-10 pr-3 py-2 border border-gray-400 rounded w-full text-sm"
                  />
                </div>
                <button className="bg-red-500 py-2 hover:bg-red-600 cursor-pointer px-8 md:px-14 text-white rounded w-full md:w-auto">
                  Search Workers
                </button>
              </div>
            </div>
          </div>
        </div>
      </Fade>
    </div>
  );
};

export default Body;
