import Header from "../components/Header";
import Footer from "../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBook,
  faDoorOpen,
  faKissWinkHeart,
  faPen,
} from "@fortawesome/free-solid-svg-icons";
import Title from "../components/Title";

const Admission = () => {
  interface infoType {
    icon: any;
    img_name: string;
    step: string;
    title: string;
    color: string;
    description: string;
  }

  interface schoolsType {
    school: string;
    classes: string;
    description: string;
    about: string[];
  }

  const information: infoType[] = [
    {
      icon: faDoorOpen,
      img_name: "vision icons",
      step: "Step 1",
      title: "Inquiry & Visit",
      color: "primary",
      description:
        "Parents/Wards can contact the school or visit the campus to make enquiries and speak with a member of our admission team.",
    },
    {
      icon: faPen,
      img_name: "mission icons",
      step: "Step 2",
      title: "Fill Application Form",
      color: "secondary",
      description:
        "Interested parents are required to fill out and submit the admission form with the necessary child and parent details.",
    },
    {
      icon: faBook,
      img_name: "vision icons",
      step: "Step 3",
      title: "Child Assessment",
      color: "primary",
      description:
        "The child/Ward will have a brief, friendly interaction or assessment to understand their learning level and readiness.",
    },
    {
      icon: faKissWinkHeart,
      img_name: "vision icons",
      step: "Step 4",
      title: "Confirmation",
      color: "neutral",
      description:
        "Successful applicants receive confirmation of admission and guidance on resumption, fees, school requirements, etc.",
    },
  ];

  const schools: schoolsType[] = [
    {
      school: "Creche",
      classes: "Kindergaten, Daycare, Nursery 1-3",
      description:
        "Our early childhood program focuses on sensory exploration, social interaction, and building the foundational motor skills necessary for lifelong learning.",
      about: [
        "Early Childhood Care",
        "Creative Play & Arts",
        "Basic Literacy & Numeracy",
        "Social Skills Development",
        "After-School Care",
      ],
    },
    {
      school: "Primary school",
      classes: "Grade 1-6",
      description:
        "We bridge the gap between early play and structured learning, ensuring students master core subjects while developing the critical thinking skills needed for the next level of their education.",
      about: [
        "Core Subject Mastery",
        "Reading & Writing Workshops",
        "Introduction to ICT",
        "Sports & Physical Education",
        "Character Development",
      ],
    },
    {
      school: "Secondary school",
      classes: "Grade 7-12",
      description:
        "Our secondary program balances technical knowledge with leadership training, preparing young adults to excel in global examinations and university life.",
      about: [
        "WAEC & NECO Preparation",
        "JAMB / UTME Coaching",
        "International Exams (SAT, IGCSE)",
        "Advanced STEM & Robotics",
        "Career Counseling",
      ],
    },
  ];

  return (
    <div>
      <Header />
      <div className=" py-[5rem] space-y-10 md:pt-[7rem] overflow-x-hidden">
        <div>
          {/* <Title
            Color={""}
            h1color={`primary`}
            h2color={`secondary`}
            pcolor={`darkText`}
            HeadingText1={"Academic"}
            HeadingText2={"Programs"}
            ParagraphText={
              "We welcome new pupils into our Creche, Nursery, Primary and Secondary classes throughout the academic year."
            }
            smallText={""}
          /> */}
          <div className=" grid grid-cols-3 gap-5 px-[5%] sm:grid-cols-1">
            {schools.map((school, index) => (
              <div
                className=" bg-neutral/10 rounded-3xl overflow-hidden"
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <div className="text-center p-5 bg-primary text-white py-14">
                  <p className=" font-bold text-2xl">{school.school}</p>
                  <p className=" text-sm">{school.classes}</p>
                </div>

                <hr />

                <div className=" p-5 space-y-3 text-gray-700">
                  <p className=" leading-tight">{school.description}</p>
                  <ul className=" list-disc px-5 space-y-3">
                    {school.about.map((about) => (
                      <li>{about}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Title
            Color={`secondary`}
            HeadingText1={"Admission"}
            HeadingText2={"Process"}
            ParagraphText={
              "We welcome new pupils into our Creche, Nursery, and Primary classes throughout the academic year with these simple steps."
            }
            smallText={"Join Our Family"}
            h1color={`primary`}
            h2color={`secondary`}
            pcolor={`darkText`}
          />
          <div className=" grid grid-cols-4 z-10 text-backgroundLight gap-5 px-[5%] sm:grid-cols-1">
            {information.map((info, index) => (
              <div
                key={index}
                className="col-span-1 flex flex-col gap-3 rounded-2xl shadow-md bg-neutral/10 h-full p-8 items-center justify-center"
                data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}
                data-aos-delay={index * 200}
              >
                <div
                  className={`w-[3rem] h-[3rem] rounded-full flex justify-center items-center bg-${info.color} bg-opacity-10 p-[15px] shadow-sm`}
                >
                  <FontAwesomeIcon
                    icon={info.icon}
                    className={`text-${info.color}`}
                  />
                </div>
                <div className=" text-center">
                  <p
                    className={`uppercase text-${info.color} text-opacity-50 font-bold text-sm`}
                  >
                    {info.step}
                  </p>
                  <h1 className=" text-lg font-bold font-display text-primary">
                    {info.title}
                  </h1>
                </div>
                <p className=" text-center text-sm">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Admission;
