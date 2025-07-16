import React from "react";
import { Logo_URL } from "./utils/containts";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { Fade } from "react-awesome-reveal";

const Footer = () => {
  return (
    <>
      <div className="h-auto bg-black p-10 text-white flex flex-col lg:flex-row justify-between">
        <Fade direction="up" triggerOnce className="flex-1 mb-10 lg:mb-0">
          <div className="flex flex-col items-center lg:items-start">
            <div className="flex items-center space-x-3">
              <img src={Logo_URL} alt="Logo" className="h-10 w-10" />
              <h1 className="text-2xl font-bold text-white">DoorServices</h1>
            </div>
            <p className="text-white text-center lg:text-justify mt-3">
              Connecting Skilled Professionals with customers who need <br />
              quality work done. Your trusted platform for finding reliable <br />
              workers.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-4 mt-6">
              <a href="#">
                <Facebook className="h-6 w-6 text-white cursor-pointer hover:text-red-500" />
              </a>
              <a href="#">
                <Instagram className="h-6 w-6 text-white cursor-pointer hover:text-red-500" />
              </a>
              <a href="#">
                <Twitter className="h-6 w-6 text-white cursor-pointer hover:text-red-500" />
              </a>
              <a href="#">
                <Linkedin className="h-6 w-6 text-white cursor-pointer hover:text-red-500" />
              </a>
            </div>
          </div>
        </Fade>

        {/* Services & Company */}
        <Fade direction="up" delay={200} triggerOnce className="flex-1 flex flex-col md:flex-row justify-center text-center md:text-left space-y-10 md:space-y-0 md:space-x-20">
          <div>
            <h1 className="text-xl font-semibold">Services</h1>
            <ul className="space-y-4 mt-4 text-gray-400">
              <li className="transition-transform duration-1000 hover:translate-x-3"><a href="#">Construction</a></li>
              <li className="transition-transform duration-1000 hover:translate-x-3"><a href="#">Electrical</a></li>
              <li className="transition-transform duration-1000 hover:translate-x-3"><a href="#">Plumbing</a></li>
              <li className="transition-transform duration-1000 hover:translate-x-3"><a href="#">Education</a></li>
              <li className="transition-transform duration-1000 hover:translate-x-3"><a href="#">Handyman</a></li>
              <li className="transition-transform duration-1000 hover:translate-x-3"><a href="#">Professional</a></li>
            </ul>
          </div>
          <div>
            <h1 className="text-xl font-semibold">Company</h1>
            <ul className="space-y-4 mt-4 text-gray-400">
              <li className="transition-transform duration-1000 hover:translate-x-3"><a href="#">About Us</a></li>
              <li className="transition-transform duration-1000 hover:translate-x-3"><a href="#">How It Works</a></li>
              <li className="transition-transform duration-1000 hover:translate-x-3"><a href="#">Pricing</a></li>
              <li className="transition-transform duration-1000 hover:translate-x-3"><a href="#">Blog</a></li>
              <li className="transition-transform duration-1000 hover:translate-x-3"><a href="#">Contact</a></li>
              <li className="transition-transform duration-1000 hover:translate-x-3"><a href="#">Support</a></li>
            </ul>
          </div>
        </Fade>
      </div>

      {/* Copyright Section */}
      <div className="bg-black text-center text-gray-400 py-4 border-t border-gray-700 text-sm">
        © {new Date().getFullYear()} DoorServices. All rights reserved |
        <a href="#" className="hover:text-white">Privacy Policy</a> |
        <a href="#" className="hover:text-white">Terms of Service</a>
      </div>
    </>
  );
};

export default Footer;