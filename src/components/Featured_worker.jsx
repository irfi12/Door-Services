import React from "react";
import { Fade } from "react-awesome-reveal";
import photo from "../../src/assets/photo.avif";
import ReactStars from "react-rating-stars-component";
import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";


const workers = [
  { name: "Mike Johnson", photo: photo, text: "Construction Specialist", rating: 4.5 },
  { name: "Sarah Lee", photo: photo, text: "Licensed Electrician", rating: 4.0 },
  { name: "John Doe", photo: photo, text: "Master Plumber", rating: 3.5 },
  { name: "Emily Smith", photo: photo, text: "Math & Science Tutor", rating: 5.0 },
];

const FeaturedWorker = () => {
  const navigation = useNavigate();

  return (
    <div className="min-h-screen p-6 md:p-10 bg-gray-200">
      <Fade direction="up" triggerOnce fraction={0.1}>
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Featured Workers</h1>
          <p className="text-gray-500">
            Professional workers across multiple industries, ready to help with
            your projects
          </p>
        </div>
      </Fade>

      {/**Cards Data */}
      <div className="flex flex-wrap justify-center gap-8">
        {workers.map((card, index) => (
          <Fade
            direction="up"
            delay={index * 100}
            key={index}
            triggerOnce
            fraction={0.1}
          >
            <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition w-full sm:w-72 md:w-80">
              <img
                src={card.photo}
                alt={card.name}
                className="h-60 w-full object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-1">{card.name}</h2>
                <p className="text-gray-600 mb-2">{card.text}</p>

                {/* Rating Value */}
                <div className="flex items-center space-x-2 mb-3">
                  <Star className="text-yellow-500 fill-current" />
                  <span className="text-gray-500 font-medium">
                    {card.rating.toFixed(1)}
                  </span>
                  <ReactStars
                    count={5}
                    value={card.rating}
                    size={20}
                    isHalf={true}
                    edit={false}
                    activeColor="#ffd700"
                  />
                </div>

                <button className="mt-2 w-full hover:bg-red-600 cursor-pointer bg-red-500 text-white py-2 rounded">
                  View Profile
                </button>
              </div>
            </div>
          </Fade>
        ))}
      </div>
      <Fade direction="up" triggerOnce fraction={0.1}>
        <div className="flex flex-col sm:flex-row justify-center mt-10 sm:mt-20 space-y-4 sm:space-y-0 sm:space-x-4">
         
          <button className="px-6 cursor-pointer py-2 bg-red-500 text-white rounded hover:bg-red-600">
            View All Workers
          </button>
          <button
            onClick={() => navigation("/dashboard")}
            className="px-6 cursor-pointer py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            View Worker Dashboard
          </button>
        </div>
      </Fade>
    </div>
  );
};

export default FeaturedWorker;
