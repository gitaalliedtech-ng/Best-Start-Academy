import Header from "../components/Header";
import Footer from "../components/Footer";
import Image from "../assets/gallery-library.jpg";
import Title from "../components/Title";
import { faBinoculars, faRocket } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const About = () => {
  interface infoType {
    icon: any;
    img_name: string;
    title: string;
    color: string;
    description: string;
  }

  const information: infoType[] = [
    {
      icon: faRocket,
      img_name: "vision icons",
      title: "Our Mission",
      color: "primary",
      description:
        "To provide a safe learning environment, deliver quality education, support holistic development, and partner with parents.",
    },
    {
      icon: faBinoculars,
      img_name: "mission icons",
      title: "Our Vision",
      color: "secondary",
      description:
        "To raise confident, curious, and well-rounded learners equipped with the skills and values needed for lifelong success.",
    },
  ];

  return (
    <div>
      <Header />
      <div className=" py-[5rem] space-y-10 px-[5%] overflow-x-hidden md:pt-[7rem]">
        <div className=" flex gap-[3rem] items-center md:flex-col-reverse">
          <div className=" w-[60%] space-y-5 md:w-full">
            <h1 className=" text-4xl font-bold uppercase">Our Story</h1>
            <p>
              Sed convallis consectetur elit, quis accumsan sapien ultrices at.
              In quis eros aliquet, accumsan purus in, fermentum augue. Sed
              dapibus luctus urna at luctus. Mauris justo orci, viverra eget
              felis sed, euismod gravida metus. Praesent fringilla iaculis justo
              sed tincidunt. In vitae tincidunt erat. Nunc nunc ex, varius sed
              odio elementum, tristique aliquam sem.
            </p>
            <p>
              Nulla sit amet mi magna. Nulla eget velit egestas, sagittis diam
              et, bibendum arcu. Mauris accumsan, orci vitae aliquet imperdiet,
              arcu sem aliquet elit, at vulputate lectus neque in magna. Aliquam
              erat volutpat. Cras eget efficitur lorem. Donec laoreet consequat
              sapien sed vulputate. Donec ut euismod mi, vitae mattis dui.
              Pellentesque molestie ultrices arcu, sit amet porta risus ornare
              id.
            </p>
          </div>
          <div className=" w-[40%] md:w-full">
            <img src={Image} alt="" />
          </div>
        </div>

        {/* v&s */}
        <div className=" grid grid-cols-2 z-10 text-backgroundLight gap-10 sm:grid-cols-1">
          {information.map((info, index) => (
            <div
              key={index}
              className={`col-span-1 flex flex-col gap-3 rounded-2xl shadow-md bg-${info.color} h-full`}
              data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}
              data-aos-delay={index * 200}
            >
              <div className=" bg-white rounded-xl p-8 h-full space-y-5 mb-1 mr-1">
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
                <p className="">{info.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* team */}
        <div>
          <Title
            Color={`primary`}
            ParagraphText={
              "Meet the dedicated educators and visionaires guiding our children towards a brighter future."
            }
            HeadingText1={"Our Leadership"}
            HeadingText2={"Team"}
            h1color={`darkText`}
            h2color={`primary`}
            smallText={"How we run"}
            pcolor={`darkText`}
          />

          <div className=" grid grid-cols-4 gap-5 sm:grid-cols-1">
            <div className=" flex flex-col items-center justify-center space-y-2">
              <img src="https://placehold.net/avatar-4.svg" alt="" />
              <div className=" text-center">
                <h1 className=" font-bold text-xl">Mr John Doe</h1>
                <p className=" text-neutral italic">Propietor</p>
              </div>
            </div>

            <div className=" flex flex-col items-center justify-center space-y-2">
              <img src="https://placehold.net/avatar-4.svg" alt="" />
              <div className=" text-center">
                <h1 className=" font-bold text-xl">Mr Harper Collins</h1>
                <p className=" text-neutral italic">Principal</p>
              </div>
            </div>

            <div className=" flex flex-col items-center justify-center space-y-2">
              <img src="https://placehold.net/avatar-4.svg" alt="" />
              <div className=" text-center">
                <h1 className=" font-bold text-xl">Mrs Floral Hart</h1>
                <p className=" text-neutral italic">Vice-Principal</p>
              </div>
            </div>

            <div className=" flex flex-col items-center justify-center space-y-2">
              <img src="https://placehold.net/avatar-4.svg" alt="" />
              <div className=" text-center">
                <h1 className=" font-bold text-xl">Mrs Jane Doe</h1>
                <p className=" text-neutral italic">Bursar</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
