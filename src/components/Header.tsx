import { useState } from "react";
import Logo from "../assets/school_logo-Photoroom.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faClose, faSignIn } from "@fortawesome/free-solid-svg-icons";

const Header = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const [navOpen, setNavOpen] = useState(false);

  return (
    <>
      {/* DESKTOP */}
      <header className=" flex items-center justify-between px-[5%] h-[15vh] text-sm shadow-md sm:hidden">
        <div className="flex items-center gap-2">
          <img src={Logo} alt="School Logo" className=" w-[10%]" />
          <h1 className="font-display leading-4 uppercase font-bold text-primary">
            Best Start <br /> International Academy
          </h1>
        </div>
        <nav className=" flex gap-8 text-darkText">
          <button onClick={() => scrollToSection("home")}>Home</button>
          <button onClick={() => scrollToSection("about")}>About</button>
          <button onClick={() => scrollToSection("admission")}>
            Admission
          </button>
          <button onClick={() => scrollToSection("gallery")}>Gallery</button>
          <button onClick={() => scrollToSection("testimonials")}>
            Testimonial
          </button>
          {/* <button onClick={() => scrollToSection("contact")}>Contact</button> */}
          <a href="/" className=" bg-primary text-white rounded-lg p-3 px-5 text-nowrap text-xs flex items-center gap-1"><FontAwesomeIcon icon={faSignIn}/> SMS Portal</a>
        </nav>
      </header>

      {/* MOBILE */}
      <header className="sm:flex flex-col items-center justify-center font-semibold hidden fixed bg-white z-50">
        <div className=" flex justify-between items-center px-[5%] h-[10vh] shadow-lg">
          <div className="flex items-center gap-1">
            <img src={Logo} alt="School Logo" className=" w-[15%]" />
            {/* <h1 className="text-xl font-bold font-display">Best Start</h1> */}
          </div>
          <div>
            <FontAwesomeIcon
              icon={navOpen ? faClose : faBars}
              className=" hidden sm:block text-lg"
              onClick={() => setNavOpen(!navOpen)}
            />
          </div>
        </div>
        <nav
          className={` flex-col items-center pt-[30%] text-xl gap-8 w-full h-[100vh] top-[10vh] right-0 ${
            navOpen ? "flex" : "hidden"
          }`}
        >
          <button
            onClick={() => {
              scrollToSection("home");
              setNavOpen(false);
            }}
          >
            Home
          </button>
          <button
            onClick={() => {
              scrollToSection("about");
              setNavOpen(false);
            }}
          >
            About
          </button>
          <button
            onClick={() => {
              scrollToSection("academics");
              setNavOpen(false);
            }}
          >
            Academics
          </button>
          <button
            onClick={() => {
              scrollToSection("admission");
              setNavOpen(false);
            }}
          >
            Admission
          </button>
          <button
            onClick={() => {
              scrollToSection("gallery");
              setNavOpen(false);
            }}
          >
            Gallery
          </button>
          <button
            onClick={() => {
              scrollToSection("testimonials");
              setNavOpen(false);
            }}
          >
            Testimonial
          </button>
          {/* <button
            onClick={() => {
              scrollToSection("contact");
              setNavOpen(false);
            }}
          >
            Contact
          </button> */}
          <a href="/">SMS Portal</a>
        </nav>
      </header>
    </>
  );
};

export default Header;
