import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Background from "../assets/better.jpg";
import { faArrowRight, faAward } from "@fortawesome/free-solid-svg-icons";

const Hero = () => {
  return (
    <div
      className="  h-[75vh] w-[90%] sm:w-full sm:rounded-none sm:my-0 m-auto rounded-3xl overflow-hidden my-6 bg-cover bg-center sm:min-h-screen"
      style={{ backgroundImage: `url(${Background})` }}
      id="home"
    >
      <div className=" w-full h-full bg-primary bg-opacity-80 flex flex-col items-center justify-center gap-5">
        <div className=" bg-secondary bg-opacity-30 px-4 p-2 rounded-full text-sm text-secondary flex items-center gap-2" data-aos="fade">
          <FontAwesomeIcon icon={faAward} />
          Private School
        </div>
        <h1 className=" text-6xl font-black tracking-tight text-center sm:text-4xl" data-aos="fade" data-aos-delay="200">
          <span className=" text-white">Nurturing Excellence,</span> <br />{" "}
          <span className="text-secondary">Building Character</span>
        </h1>
        <p className=" text-lightText text-lg text-center w-[70%] sm:w-[90%] sm:text-base" data-aos="fade" data-aos-delay="400">
          At Best Start International Academy, we believe every child deserves a strong foundation. Our learning environment combines structured academics, creative play, and character development to help children grow confidently and joyfully.
        </p>
        <a href="#admission" className=" flex items-center gap-1 border border-secondary bg-secondary p-4 px-10 rounded-full hover:bg-white hover:border-white" data-aos="fade" data-aos-delay="600">Start Admission Process <FontAwesomeIcon icon={faArrowRight} /></a>
      </div>
    </div>
  );
};

export default Hero;