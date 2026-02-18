import Logo from "../assets/school_logo-Photoroom.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const date = new Date();
  const year = date.getFullYear();

  return (
    <footer
      id="contact"
      className="  px-[5%] p-14 bg-primary text-surfaceLight text-sm text-white flex flex-col gap-8"
    >
      <div className="grid grid-cols-3 gap-10 sm:grid-cols-1 sm:px-[5%]">
        {/* LOGO */}
        <div className=" col-span-1 flex flex-col gap-2" data-aos="fade-up" data-aos-delay="0">
          <div className="flex items-center gap-2">
            <img src={Logo} alt="School Logo" className=" w-[15%]" />
            <h1 className="font-display leading-4 uppercase font-bold">
              Best Start <br /> International Academy
            </h1>
          </div>
          <p className=" text-sm text-lightText">
            Building Strong Foundations for a Brighter Future
          </p>
          {/* SOCIAL ICONS */}
          <div className=" flex gap-3">
            <a href="https://www.facebook.com/profile.php?id=100071373133508" target="blank" className=" w-7 h-7 rounded-full flex items-center justify-center p-2 bg-secondary bg-opacity-25">
              <FontAwesomeIcon icon={faFacebookF} className="text-secondary" />
            </a>
            <a href="https://www.instagram.com/" target="blank" className=" w-7 h-7 rounded-full flex items-center justify-center p-2 bg-secondary bg-opacity-25">
              <FontAwesomeIcon icon={faInstagram} className="text-secondary" />
            </a>
            <a href="https://www.twitter.com/" target="blank" className=" w-7 h-7 rounded-full flex items-center justify-center p-2 bg-secondary bg-opacity-25">
              <FontAwesomeIcon icon={faTwitter} className="text-secondary" />
            </a>
            <a href="https://www.linkedin.com/" target="blank" className=" w-7 h-7 rounded-full flex items-center justify-center p-2 bg-secondary bg-opacity-25">
              <FontAwesomeIcon icon={faLinkedinIn} className="text-secondary" />
            </a>
          </div>
        </div>

        {/* LINKS */}
        <div className=" col-span-1 flex flex-col gap-3 w-fit m-auto sm:m-0" data-aos="fade-up" data-aos-delay="150">
          <h1 className=" uppercase text-textSecondary font-bold">
            Quick Links
          </h1>
          <p
            onClick={() => scrollToSection("home")}
            className=" cursor-pointer text-lightText hover:text-secondary"
          >
            Home
          </p>
          <p
            onClick={() => scrollToSection("about")}
            className=" cursor-pointer text-lightText hover:text-secondary"
          >
            About Us
          </p>
          <p
            onClick={() => scrollToSection("services")}
            className=" cursor-pointer text-lightText hover:text-secondary"
          >
            Services
          </p>
          <p
            onClick={() => scrollToSection("contact")}
            className=" cursor-pointer text-lightText hover:text-secondary"
          >
            Contact Us
          </p>
        </div>

        {/* CONTACT */}
        <div className=" col-span-1 flex flex-col gap-3" data-aos="fade-up" data-aos-delay="300">
          <h1 className=" uppercase text-textSecondary font-bold">
            CONTACT INFORMATION
          </h1>
          {/* ADDRESS */}
          <div className=" flex gap-2 items-center">
            <FontAwesomeIcon icon={faLocationDot} className=" text-secondary" />
            <p className=" text-lightText">
              #5 Wizor Street by Valandy Hotel, Omuokiri Road , Port Harcourt, Nigeria, 500272
            </p>
          </div>
          {/* PHONE */}
          <div className=" flex gap-2 items-center">
            <FontAwesomeIcon icon={faPhone} className="text-secondary" />
            <a href="tel:" className=" text-lightText">
              0803 119 0004
            </a>
          </div>
          {/* EMAIL */}
          <div className=" flex gap-2 items-center">
            <FontAwesomeIcon icon={faEnvelope} className="text-secondary" />
            <a href="mailto:" className=" text-lightText">
              contactbeststart@gmail.com
            </a>
          </div>
          {/* WORK HOURS */}
          <div className=" flex gap-2 items-center">
            <FontAwesomeIcon icon={faClock} className="text-secondary" />
            <p className=" text-lightText">
              Mon-Fri: 8:00am to 4:00pm
            </p>
          </div>
          
        </div>
      </div>
      <hr className=" outline-none border-none h-[0.5px] bg-neutral rounded-full" />
      <p className=" text-center text-sm">
        &copy; {year} Best Start International Academy. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;