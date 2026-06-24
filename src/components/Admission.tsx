// import Title from "./Title";

const Admission = () => {
  interface infoType {
    number: number,
    heading: string,
    detail: string
  }

  const information:infoType[] = [{
    number: 1,
    heading: "Inquiry & Visit",
    detail: "Parents/Wards can contact the school or visit the campus to make enquiries and speak with a member of our admission team."
  },
  {
    number: 2,
    heading: "Complete the Application Form",
    detail: "Interested parents/Wards are required to fill out and submit the admission form with the necessary child and parent details."
  },
  {
    number: 3,
    heading: "Child Assessment/Interaction",
    detail: "The child/Ward will have a brief, friendly interaction or assessment to understand their learning level and readiness."
  },
  {
    number: 4,
    heading: "Confirmation and onboarding",
    detail: "Successful applicants receive confirmation of admission and guidance on resumption, fees, and school requirements."
  },
]

  return (
    <div id="admission" className=" bg-primary h-screen md:h-auto md:py-[5rem] flex items-center justify-center">
      {/* <div data-aos="fade-up">
        <Title
          Color={`secondary`}
          HeadingText1={"Admission"}
          HeadingText2={"Process"}
          ParagraphText={
            "We welcome new pupils into our Creche, Nursery, and Primary classes throughout the academic year with these simple steps."
          }
          smallText={"Join Our Family"}
          h1color={`white`}
          h2color={`secondary`}
          pcolor={`lightText`}
        />
      </div> */}

      <main className=" grid grid-cols-3 p-[5%] gap-5 items-center text-white sm:grid-cols-1">
        <div className=" col-span-1 sm:text-center" data-aos="fade-right">
          <h1 className=" text-[40px] font-bold sm:text-3xl">Admission Process</h1>
          <p className=" text-lightText w-[90%] sm:w-full">We have made our admission process simple and transparent. Follow these steps to join Best start academy.</p>
        </div>

        <div className=" col-span-2 grid grid-cols-2 gap-5 sm:grid-cols-1">
          {information.map((info, index) => (
              <div
                key={index}
                className=" col-span-1 bg-neutral bg-opacity-25 rounded-xl p-4 flex flex-col gap-1"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <h1 className=" text-4xl text-secondary font-bold font-display">0{info.number}</h1>
                <h4 className=" text-xl  font-bold font-display">{info.heading}</h4>
                <p className=" text-lightText">{info.detail}</p>
              </div>
            )
          )}
        </div>
      </main>
    </div>
  );
};

export default Admission;