import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  faArrowRight,
  faEnvelope,
  faLocationPin,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Contact = () => {
  interface infoType {
    icon: any;
    img_name: string;
    title: string;
    color: string;
    body: any;
  }

  const information: infoType[] = [
    {
      icon: faLocationPin,
      img_name: "location",
      title: "Visit Us",
      color: "primary",
      body: (
        <div className=" space-y-3">
          <p>
            Plot 5 Wizor Street by Valandy Hotel, Omuokiri Road , Port Harcourt,
            Nigeria, 500272
          </p>
          <a href="https://maps.app.goo.gl/ZVYehvXfz68gkANJ7" className=" flex items-center gap-1 text-primary">
            Get directions{" "}
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />{" "}
          </a>
        </div>
      ),
    },
    {
      icon: faPhone,
      img_name: "phone",
      title: "Call Us",
      color: "secondary",
      body: (
        <div className=" space-y-3">
          <div>
            <p>+234 803 119 0004</p>
            <p>+234 803 202 0004</p>
          </div>
          <a href="tel:+2348031190004" className="flex items-center gap-1 text-secondary">
            Call now{" "}
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />{" "}
          </a>
        </div>
      ),
    },
    {
      icon: faEnvelope,
      img_name: "email",
      title: "Email Us",
      color: "neutral",
      body: (
        <div className=" space-y-3">
          <div>
            <p>contactbeststart@gmail.com</p>
            <p>infobeststart@gmail.com</p>
          </div>
          <a href="mailto:contactbeststart@gmail.com" className=" flex items-center gap-1 text-neutral">
            Send email{" "}
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />{" "}
          </a>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Header />
      <div className=" py-[5rem] space-y-10 overflow-x-hidden md:pt-[7rem]">
        <div className=" grid grid-cols-3 z-10 text-backgroundLight gap-10 px-[5%] sm:grid-cols-1">
          {information.map((info, index) => (
            <div
              key={index}
              className={`col-span-1 flex flex-col gap-3 rounded-2xl shadow-md bg-${info.color} h-full`}
              data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}
              data-aos-delay={index * 200}
            >
              <div className=" bg-white rounded-xl mt-1 p-8 h-full space-y-5">
                <div
                  className={`w-[3rem] h-[3rem] rounded-lg flex justify-center items-center bg-${info.color} bg-opacity-10 p-[15px] shadow-sm`}
                >
                  <FontAwesomeIcon
                    icon={info.icon}
                    className={`text-${info.color}`}
                  />
                </div>
                <h1 className=" text-2xl font-bold font-display text-primary">
                  {info.title}
                </h1>
                <div className="">{info.body}</div>
              </div>
            </div>
          ))}
        </div>

        <div className=" grid grid-cols-3 sm:grid-cols-1 gap-10 px-[5%]">
          {/* map */}
          <div className=" col-span-2 md:col-span-1 rounded-lg overflow-hidden shadow-md border">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.0668651628716!2d6.924539167764202!3d4.928473228724286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069dbf15ad02b13%3A0x2c3e268256ec39ac!2sBEST%20START%20INT&#39;L%20ACADEMY!5e0!3m2!1sen!2sng!4v1773142764159!5m2!1sen!2sng" className=" md:h-[500px]" title="map" width={"100%"} height={"100%"} loading="lazy"></iframe>
          </div>

          {/* working hours */}
          <div className=" bg-neutral/10 rounded-xl p-8 space-y-5">
            <h1 className=" font-bold text-2xl text-primary">Office hours</h1>
            <div className=" space-y-3">
              <div className=" flex justify-between items-center">
                <p className=" text-sm">Monday</p>
                <p className=" font-bold text-primary">7:00 AM - 3:00 PM</p>
              </div>
              <hr className=" bg-neutral/10 h-[0.5px] outline-none border-none" />
              <div className=" flex justify-between items-center">
                <p className=" text-sm">Tuesday</p>
                <p className=" font-bold text-primary">7:00 AM - 3:00 PM</p>
              </div>
              <hr className=" bg-neutral/10 h-[0.5px] outline-none border-none" />
              <div className=" flex justify-between items-center">
                <p className=" text-sm">Wednesday</p>
                <p className=" font-bold text-primary">7:00 AM - 3:00 PM</p>
              </div>
              <hr className=" bg-neutral/10 h-[0.5px] outline-none border-none" />
              <div className=" flex justify-between items-center">
                <p className=" text-sm">Thursday</p>
                <p className=" font-bold text-primary">7:00 AM - 3:00 PM</p>
              </div>
              <hr className=" bg-neutral/10 h-[0.5px] outline-none border-none" />
              <div className=" flex justify-between items-center">
                <p className=" text-sm">Friday</p>
                <p className=" font-bold text-primary">7:00 AM - 3:00 PM</p>
              </div>
              <hr className=" bg-neutral/10 h-[0.5px] outline-none border-none" />
              <div className=" flex justify-between items-center">
                <p className=" text-sm">Sat & Sun</p>
                <p className=" uppercase font-bold text-neutral">Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
