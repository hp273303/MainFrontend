import TestimonialCard from "@/designs/molecules/cards/TestimonialCard";
import React from "react";

const TestimonialSection = () => {
  return (
    <section className="bg-[#222222]  py-[100px]">
      <p className="md:text-[48px] text-2xl text-center font-bold text-[#fff]">
        What Our{" "}
        <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
          Clients Say
        </span>
      </p>

      <div className="flex justify-between container gap-6 mx-auto mt-[46px] md:flex-row flex-col">
        <TestimonialCard />
        <TestimonialCard />
      </div>
    </section>
  );
};

export default TestimonialSection;
