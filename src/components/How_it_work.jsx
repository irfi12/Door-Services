import React from "react";
import { Fade } from "react-awesome-reveal";

const Number = [
  { number: "250+", text: "Professional Workers" },
  { number: "250+", text: "Job Completed" },
  { number: "250+", text: "Client Satisfiction" },
  { number: "250+", text: "Cities Served" },
];

const How_it_work = () => {
  return (
    <div className="min-h-screen p-6">
      <Fade direction="up" triggerOnce fraction={0.1}>
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">How it Works</h1>
          <p className="text-gray-500">
            Getting professional help for your project is simple and
            straightforward
          </p>
        </div>
      </Fade>
      <div className="flex flex-col md:flex-row mt-10 md:mt-20 justify-center items-center md:space-x-10 space-y-10 md:space-y-0">
        <Fade direction="up" delay={100} triggerOnce fraction={0.1}>
          <div className="flex flex-col items-center text-center w-64">
            <h1 className="p-3 bg-red-500 rounded-full w-16 h-16 text-3xl text-white flex items-center justify-center">
              1
            </h1>
            <h2 className="mt-3 font-semibold text-lg">Post Your Job</h2>
            <span className="text-sm text-gray-600 mt-2">
              Describe your project and requirements. Our platform will match you
              with qualified workers.
            </span>
          </div>
        </Fade>

        <Fade direction="up" delay={200} triggerOnce fraction={0.1}>
          <div className="flex flex-col items-center text-center w-64">
            <h1 className="p-3 bg-red-500 rounded-full w-16 h-16 text-3xl text-white flex items-center justify-center">
              2
            </h1>
            <h2 className="mt-3 font-semibold text-lg">Choose Your Worker</h2>
            <span className="text-sm text-gray-600 mt-2">
              Review profiles, ratings, and quotes from interested workers. Select
              the best fit for your project.
            </span>
          </div>
        </Fade>

        <Fade direction="up" delay={300} triggerOnce fraction={0.1}>
          <div className="flex flex-col items-center text-center w-64">
            <h1 className="p-3 bg-red-500 rounded-full w-16 h-16 text-3xl text-white flex items-center justify-center">
              3
            </h1>
            <h2 className="mt-3 font-semibold text-lg">Get It Done</h2>
            <span className="text-sm text-gray-600 mt-2">
              Work with your chosen professional to complete your project. Pay
              securely through our platform.
            </span>
          </div>
        </Fade>
      </div>
      <Fade direction="up" triggerOnce fraction={0.1}>
        <div className="bg-[#860d0d] text-white py-10 md:py-20 mt-16 flex flex-wrap justify-center gap-8 md:gap-16">
          {Number.map((item, index) => (
            <div key={index} className="text-center p-4">
              <div className="text-3xl md:text-4xl font-bold ">{item.number}</div>
              <div className="text-sm mt-2 text-gray-100">{item.text}</div>
            </div>
          ))}
        </div>
      </Fade>
    </div>
  );
};

export default How_it_work;
