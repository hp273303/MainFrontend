import IndustryCard from "@/designs/molecules/cards/IndustryCard";
import { whyChooseUseList } from "@/designs/templates/BulkSmsTemplate/utils";
import React from "react";

const WhyChooseUsSection = () => {
  return (
    <section className="bg-[#F4F6FC] py-[80px] md:py-[100px] flex flex-col px-4 lg:px-0 items-center">
      <p className="text-body text-center font-bold text-[#767C8C]">
        Why{" "}
        <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
          Choose Us
        </span>
      </p>
      <h2 className="text-4xl md:text-5xl font-bold text-center max-w-3xl lg:max-w-[887px] mt-3 leading-[130%]">
        Advantages Of{" "}
        <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
          Campaign Nova
        </span>
      </h2>
      <p className="text-body text-[#474C59] mt-5 max-w-lg md:max-w-[591px] text-center">
        Campaign Nova delivers reliable, data-driven election campaigns with
        cutting-edge technology and AI-powered insights. Stay ahead and win with
        confidence.
      </p>

      <div className="flex flex-wrap justify-center gap-5 mt-6 container mx-auto">
        {whyChooseUseList &&
          whyChooseUseList.map((item) => {
            return (
              <IndustryCard
                title={item.title}
                key={item.id}
                icon={item.icon}
                isSideBorder
                className="w-auto lg:basis-[calc(33.33%-20px)] md:basis-[calc(50%-20px)] basis-[calc(100%-20px)]"
              />
            );
          })}
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
