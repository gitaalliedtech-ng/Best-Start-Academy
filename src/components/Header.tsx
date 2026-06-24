import { useState } from "react";
import Logo from "../assets/school_logo-Photoroom.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faClose, faSignIn } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const Header = () => {
  // const scrollToSection = (sectionId: string) => {
  //   const element = document.getElementById(sectionId);
  //   element?.scrollIntoView({ behavior: "smooth" });
  // };

  const [navOpen, setNavOpen] = useState(false);

  return (
    <>
      {/* DESKTOP */}
      <header className=" flex items-center justify-between px-[5%] h-[15vh] text-sm shadow-md sm:hidden">
        <div className="flex items-center gap-2">
          <img src={Logo} alt="School Logo" className=" w-[7%] md:w-[10%]" />
          <h1 className="font-display leading-4 uppercase font-bold text-primary">
            Best Start <br /> International Academy
          </h1>
        </div>
        <nav className=" flex items-center gap-8 text-darkText font-semibold">
          <Link to={"/"}>Home</Link>
          <Link to={"/about"}>About</Link>
          <Link to={"/admission"}>Admission</Link>
          <Link to={"/gallery"}>Gallery</Link>
          <Link to={"/contact"}>Contact</Link>
          <a
            href="https://bss.gitaalliedtech.com"
            target="blank"
            className=" bg-primary text-white rounded-lg p-3 px-5 text-nowrap md:text-xs flex items-center gap-1"
          >
            <FontAwesomeIcon icon={faSignIn} /> SMS Portal
          </a>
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
          <Link to={"/"}
            onClick={() => {
              setNavOpen(false);
            }}
          >
            Home
          </Link>
          <Link to={"/about"}
            onClick={() => {
              setNavOpen(false);
            }}
          >
            About
          </Link>
          <Link to={"/admission"}
            onClick={() => {
              setNavOpen(false);
            }}
          >
            Admission
          </Link>
          <Link to={"/gallery"}
            onClick={() => {
              setNavOpen(false);
            }}
          >
            Gallery
          </Link>
          <Link to={"/contact"}
            onClick={() => {
              setNavOpen(false);
            }}
          >
            Contact
          </Link>
          <a href="https://bss.gitaalliedtech.com" target="blank">SMS Portal</a>
        </nav>
      </header>
    </>
  );
};

export default Header;
