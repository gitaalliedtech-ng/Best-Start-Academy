const Title = ({
  Color,
  h1color,
  h2color,
  HeadingText1,
  HeadingText2,
  ParagraphText,
  smallText,
  pcolor
}) => {
  return (
    <div className=" flex flex-col items-center gap-2 pt-[4%] pb-[2%] sm:text-center sm:py-[7%]">
      <div
        className={`rounded-full p-2 px-4 bg-${Color} text-${Color} bg-opacity-30`}
      >
        <p className=" text-xs">{smallText}</p>
      </div>
      <h1 className=" text-5xl font-extrabold tracking-tight sm:text-4xl">
        <span className={` text-${h1color} font-display`}>{HeadingText1}</span>{" "}
        <span className= {`text-${h2color} font-display`}>{HeadingText2}</span>
      </h1>
      <p className={`text-${pcolor} ${ParagraphText === '' ? "hidden" : "block"} text-lg text-center w-[60%] m-auto sm:text-sm sm:w-[90%]`}>
        {ParagraphText}
      </p>
    </div>
  );
};

export default Title;
