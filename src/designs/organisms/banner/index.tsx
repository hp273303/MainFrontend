import React from "react";

const Banner: React.FC<{ image: string; content: string }> = ({
  image,
  content,
}) => {
  return (
    <div className="mt-12">
      <section className="h-64 md:h-[452px] mt-[80px] w-full bg-cover bg-center bg-no-repeat relative">
        <div
          style={{
            backgroundImage: `url(${image})`,
          }}
          className="absolute left-0 top-0 size-full bg-cover bg-center bg-no-repeat bg-[#00000085] bg-blend-multiply"
        />
        <div className="flex flex-col items-center justify-center h-full relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-center max-w-3xl lg:max-w-[864px] text-white">
            {content}
          </h1>
        </div>
      </section>
    </div>
  );
};

export default Banner;
