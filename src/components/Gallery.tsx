import art from '../assets/gallery-art.jpg'
import classroom from '../assets/gallery-classroom.jpg'
import graduation from '../assets/gallery-graduation.jpg'
import library from '../assets/gallery-library.jpg'
import science from '../assets/gallery-science.jpg'
import sport from '../assets/gallery-sports.jpg'
import Title from './Title'

const Gallery = () => {
  interface galleryType{
    image: any
    text: string
  }

  const gallery:galleryType[] = [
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
    <div id="gallery" className=" bg-backgroundDark pb-[5%]">
      <div id="testimonials" className=" px-[5%] p-10 flex flex-col gap-10">
        <div data-aos="fade-up">
          <Title
            Color={`primary`}
            h1color={`darkText`}
            h2color={`primary`}
            ParagraphText={
              "Life at Best Start International Academy - Take a glimpse into life at Best Start. From classrooms to sports fields, see how our students learn, grow, and thrive."
            }
            HeadingText1={"Our"}
            HeadingText2={"Gallery"}
            smallText={"School Life"}
            pcolor={`darkText`}
          />
        </div>
        <div className=" gallery-content grid grid-cols-3 gap-10 px-[5%] sm:px-[1%] sm:grid-cols-1 sm:gap-5">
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
      </div>
    </div>
  );
};

export default Gallery;