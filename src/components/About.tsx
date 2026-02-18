import { faBinoculars, faHandshake, faRocket } from "@fortawesome/free-solid-svg-icons";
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
      icon: faHandshake,
      img_name: "vision icons",
      title: "Our Learning Approach",
      color: "primary",
      description:
        "We adopt a play-based and structured learning system, ensuring children enjoy learning while building strong academic foundations.",
    },
  ];

  return (
    <div className=" pb-[7%] overflow-x-hidden" id="about">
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
            <div className=" bg-white rounded-xl mb-1 p-8 h-full space-y-2">
              <div className= {`w-[3rem] h-[3rem] rounded-full flex justify-center items-center bg-${info.color} bg-opacity-25 p-[15px] shadow-sm`}>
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