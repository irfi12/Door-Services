import React from 'react';
import { Fade } from 'react-awesome-reveal';
import construction from '../../src/assets/construction.jpg';
import education from '../../src/assets/education.jpg';
import electricain from '../../src/assets/electricain.png';
import handyman from '../../src/assets/handyman.png';
import plumbing from '../../src/assets/plumbing.jpg';
import professional from '../../src/assets/professional.jpg';
import { ArrowBigRightIcon } from 'lucide-react';

const Cards = [
  {name: "Construction", picture: construction, text: "Professional construction workers for all your building needs",index: "240+ Workers"},
  {name: "Electrical",picture: electricain,text: "Licensed electricians for safe and reliable electrical work",index: "180+ Workers"},
  {name: "Plumbing",picture: plumbing,text: "Expert plumbers for all your plumbing needs and repairs",index: "160+ Workers"},
  {name: "Education",picture: education,text: "Qualified educators and tutors for all subjects",index: "320+ Workers"},
  {name: "Handyman",picture: handyman,text: "Skilled handyman for repairs and maintenance tasks",index: "200+ Workers"},
  {name: "Professional",picture: professional,text: "Business professionals for consulting and specialized services",index: "150+ Workers"},
];

const Services = () => {
  return (
    <div className="min-h-screen p-6">
      <Fade direction="up" triggerOnce fraction={0.1}>
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2">Our Services</h1>
          <p className="text-gray-500">
            Professional workers across multiple industries, ready to help with your projects
          </p>
        </div>
      </Fade>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Cards.map((item, index) => (
          <Fade direction="up" delay={index * 100} key={item.name} triggerOnce fraction={0.1}>
            <div
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition h-full"
            >
              <img
                src={item.picture}
                alt={item.name}
                className="w-full h-64 sm:h-72 md:h-80 object-cover"
              />
              <div className="p-4 flex flex-col">
                <h2 className="text-xl font-semibold mb-2">{item.name}</h2>
                <p className="text-gray-600 mb-3">{item.text}</p>
                <div className='flex justify-between items-center mt-auto'>
                  <span className="text-purple-600 font-medium">{item.index}</span>
                  <a href="#" className='cursor-pointer'>
                    <ArrowBigRightIcon  className='transition-transform duration-1000 hover:translate-x-2'/>
                  </a>
                </div>
              </div>
            </div>
          </Fade>
        ))}
      </div>
    </div>
  );
};

export default Services;
