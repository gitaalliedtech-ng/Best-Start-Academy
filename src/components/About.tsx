import { faBinoculars, faHandHoldingHeart, faRocket } from "@fortawesome/free-solid-svg-icons";
import Title from "./Title";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const About = () => {

  interface infoType {
    icon: any,
    img_name: string,
    title: string,
    color: string,
    description: string
  }

  const information:infoType[] = [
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
    {
      icon: faHandHoldingHeart,
      img_name: "vision icons",
      title: "Our Core Values",
      color: "neutral",
      description:
        "Integrity, Respect, Excellence, Empathy, and Responsibility.",
    },
  ];

  return (
    <div className=" overflow-x-hidden h-screen md:h-auto md:py-[5rem] flex flex-col items-center justify-center" id="about">
      <div data-aos="fade-up">
        <Title
          Color={`primary`}
          ParagraphText={
            "Best Start International Academy is a private educational institution dedicated to providing quality early childhood and primary education in a warm, supportive environment."
          }
          HeadingText1={"About"}
          HeadingText2={"Us"}
          h1color={`darkText`}
          h2color={`primary`}
          smallText={"Who We Are"}
          pcolor={`darkText`}
        />
      </div>

      <div
        className=" grid grid-cols-3 z-10 text-backgroundLight gap-10 px-[5%] sm:grid-cols-1"
      >
        {information.map((info, index) => (
          <div
            key={index}
            className={`col-span-1 flex flex-col gap-3 rounded-2xl shadow-md bg-${info.color} h-full`}
            data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}
            data-aos-delay={index * 200}
          >
            <div className=" bg-white rounded-xl mb-1 p-8 h-full space-y-5">
              <div className= {`w-[3rem] h-[3rem] rounded-lg flex justify-center items-center bg-${info.color} bg-opacity-10 p-[15px] shadow-sm`}>
                <FontAwesomeIcon
                  icon={info.icon}
                  className= {`text-${info.color}`}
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
    </div>
  );
};

export default About;