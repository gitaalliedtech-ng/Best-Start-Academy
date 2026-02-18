import {
  faCaretLeft,
  faCaretRight,
  faQuoteRight,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import Title from "./Title";

const Testimonial = () => {
  interface TestimonialType {
    name: string;
    portfolio: string,
    review: string;
  }

  const testimonials: TestimonialType[] = [
    {
      name: "John Doe",
      portfolio: "Grade 4 Teacher",
      review:
        "Best Start has really helped my child become more confident and expressive. The teachers are caring and professional.",
    },
    {
      name: "Jane Doe",
      portfolio: "Grade 6 Student",
      review:
        "I love the balance between learning and play. My child is always excited to go to school.",
    },
    {
      name: "Bob Smith",
      portfolio: "Grade 5 Parent",
      review:
        "The school environment is safe, friendly, and well-organised. I'm pleased with my choice.",
    },
    {
      name: "Alice Johnson",
      portfolio: "Grade 1 Student",
      review:
        "Best Start has really helped my child become more confident and expressive. The teachers are caring and professional.",
    },
    {
      name: "Mike Brown",
      portfolio: "KIndergarten Teacher",
      review:
        "I love the balance between learning and play. My child is always excited to go to school.",
    },
    {
      name: "Emily Davis",
      portfolio: "Creche parent",
      review:
        "The school environment is safe, friendly, and well-organised. I'm pleased with my choice.",
    },
  ];

  const [showIndex, setShowIndex] = useState(0);
  const [showIndexMobile, setShowIndexMobile] = useState(0);

  // desktop
  useEffect(() => {
    const intervalId = setInterval(() => {
      setShowIndex((prevIndex) => (prevIndex + 2) % testimonials.length);
    }, 5000);

    return () => clearInterval(intervalId);
  }, [testimonials.length]);

  const handleNext = () => {
    setShowIndex((prevIndex) => (prevIndex + 2) % testimonials.length);
  };

  const handlePrev = () => {
    setShowIndex(
      (prevIndex) => (prevIndex - 2 + testimonials.length) % testimonials.length
    );
  };

  const currentTestimonials = [
    { testimonial: testimonials[showIndex], realIndex: showIndex },
    { testimonial: testimonials[(showIndex + 1) % testimonials.length], realIndex: (showIndex + 1) % testimonials.length },
  ];

  // mobile
  useEffect(() => {
    const intervalId = setInterval(() => {
      setShowIndexMobile((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(intervalId);
  }, [testimonials.length]);

  const handleNextMobile = () => {
    setShowIndexMobile((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrevMobile = () => {
    setShowIndexMobile(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div
      id="testimonials"
      className=" px-[5%] p-10 flex flex-col gap-10 bg-white"
    >
      <div data-aos="fade-up">
        <Title
          Color={`primary`}
          ParagraphText={
            ""
          }
          HeadingText1={"Testimonials"}
          HeadingText2={""}
          h1color={`darkText`}
          h2color={`primary`}
          smallText={"What Parents are Saying"}
          pcolor={`darkText`}
        />
      </div>

      <div className=" flex items-center justify-center gap-5 w-[80%] sm:w-full sm:gap-2 m-auto">
        {/* Previous button - desktop */}
        <div
          onClick={handlePrev}
          className=" cursor-pointer flex sm:hidden items-center justify-center p-2 rounded-full"
        >
          <FontAwesomeIcon
            icon={faCaretLeft}
            className=" text-primary text-lg"
          />
        </div>
        {/* Previous button - mobile */}
        <div
          onClick={handlePrevMobile}
          className=" cursor-pointer hidden sm:flex items-center justify-center p-2 rounded-full"
        >
          <FontAwesomeIcon
            icon={faCaretLeft}
            className=" text-primary text-lg"
          />
        </div>

        {/* Testimonial container - desktop */}
        <div className=" testimonial-container flex sm:hidden items-center justify-between">
          {currentTestimonials.map(({ testimonial, realIndex }, mapIndex) => (
            <div
              key={`desktop-${realIndex}`}
              className="testimonial w-[48%] bg-background shadow-md p-5 rounded-lg h-[15rem] flex flex-col justify-center gap-5"
              data-aos="fade-up"
              data-aos-delay={mapIndex * 150}
            >
              <FontAwesomeIcon
                icon={faQuoteRight}
                className=" text-primary text-2xl"
              />
              <div className=" text-xs text-secondary flex gap-1 items-center">
                <FontAwesomeIcon icon={faStar} />
                <FontAwesomeIcon icon={faStar} />
                <FontAwesomeIcon icon={faStar} />
                <FontAwesomeIcon icon={faStar} />
                <FontAwesomeIcon icon={faStar} />
              </div>
              <p>{testimonial.review}</p>
              <div className="">
                <p className="name font-bold text-darkText">
                  {testimonial.name}
                </p>
                <p className=" text-darkText italic text-xs">
                  {testimonial.portfolio}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial container - mobile */}
        <div className=" testimonial-container hidden sm:flex items-center justify-between sm:flex-col sm:gap-10">
          <div
            key={`mobile-${showIndexMobile}`}
            className="testimonial w-[48%] bg-background shadow-md p-5 rounded-lg flex flex-col justify-center gap-5 sm:w-full"
            data-aos="fade-up"
          >
            <FontAwesomeIcon
              icon={faQuoteRight}
              className=" text-primary text-2xl"
            />
            <div className=" text-xs text-secondary flex gap-1 items-center">
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
            </div>
            <p>{testimonials[showIndexMobile].review}</p>
            <div className="">
              <p className="name font-bold text-darkText">
                {testimonials[showIndexMobile].name}
              </p>
              <p className=" text-darkText italic text-xs">
                {testimonials[showIndexMobile].portfolio}
              </p>
            </div>
          </div>
        </div>

        {/* Next button - desktop */}
        <div
          onClick={handleNext}
          className=" cursor-pointer flex sm:hidden items-center justify-center p-1 rounded-full"
        >
          <FontAwesomeIcon
            icon={faCaretRight}
            className=" text-primary text-lg"
          />
        </div>
        {/* Next button - mobile */}
        <div
          onClick={handleNextMobile}
          className=" cursor-pointer hidden sm:flex items-center justify-center p-1 rounded-full"
        >
          <FontAwesomeIcon
            icon={faCaretRight}
            className=" text-primary text-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Testimonial;