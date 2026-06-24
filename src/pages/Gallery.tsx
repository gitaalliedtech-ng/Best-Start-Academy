import Header from "../components/Header";
import Footer from "../components/Footer";
import art from "../assets/gallery-art.jpg";
import classroom from "../assets/gallery-classroom.jpg";
import graduation from "../assets/gallery-graduation.jpg";
import library from "../assets/gallery-library.jpg";
import science from "../assets/gallery-science.jpg";
import sport from "../assets/gallery-sports.jpg";

const Gallery = () => {
  interface galleryType {
    image: any;
    text: string;
  }

  const gallery: galleryType[] = [
    {
      image: art,
      text: "Creative Arts",
    },
    {
      image: classroom,
      text: "Interactive Classrooms",
    },
    {
      image: graduation,
      text: "Graduation Day",
    },
    {
      image: library,
      text: "Modern Library",
    },
    {
      image: science,
      text: "Science Labs",
    },
    {
      image: sport,
      text: "Sports and Athletics",
    },
  ];

  return (
    <div>
      <Header />
      <div className=" gallery-content grid grid-cols-3 gap-10 px-[5%] sm:px-[1%] sm:grid-cols-1 sm:gap-5 py-[5rem] overflow-x-hidden md:pt-[7rem]">
          {gallery.map((picture, index) => (
            <div
              key={index}
              className=" relative rounded-xl overflow-hidden"
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              <img src={picture.image} alt="" />
              <div className=" absolute w-full bottom-0 left-0 pl-4 bg-gradient-to-t from-slate-800 to-transparent h-[75%] flex items-end pb-4 font-bold text-white">
                {picture.text}
              </div>
            </div>
          ))}
        </div>
      <Footer />
    </div>
  );
};

export default Gallery;
