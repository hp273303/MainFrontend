import React from "react";
import Banner from "@/designs/organisms/banner";
import Image from "next/image";

import BulkBanner from "@/assets/images/bulk-sma-banner.jpeg";
import SetUpCallSection from "@/designs/organisms/set-up-call-section";
import { Button } from "@/designs/atoms/button";
import AboutBulkSms from "@/assets/images/about-bulk-sms.png";
import { smsFucntion, smsOffering } from "./utils";
import IndustryCard from "@/designs/molecules/cards/IndustryCard";
import IconDropbox from "@/icons/IconDropbox";
import IconFlexPort from "@/icons/IconFlexPort";
import IconShopify from "@/icons/IconShopify";
import IconSalesSoft from "@/icons/IconSalessoft";
import IconAirbnb from "@/icons/IconAirbnb";
import WhyChooseUsSection from "@/designs/organisms/why-choose-us-section";
import TestimonialSection from "@/designs/organisms/testimonial-section";

const BulkSmsTemplate = () => {
  return (
    <div className="mt-12">
      <Banner image={BulkBanner.src} content="Bulk SMS" />

      <section className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[64px] px-4 lg:px-0 my-[80px]">
        <div className="flex flex-col items-center md:items-start justify-center lg:pr-40">
          <p className="text-base">
            <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
              About
            </span>{" "}
            Bulk SMS
          </p>
          <h1 className="text-3xl md:text-5xl text-center md:text-start font-bold max-w-lg lg:max-w-[680px]">
            What is{" "}
            <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
              Bulk SMS Service
            </span>
          </h1>
          <p className="text-lg text-center md:text-start text-[#767C8C] w-full md:max-w-[565px] mt-6">
            Bulk SMS marketing is a technique where text messages are used to
            spread a promotional message to a large number of people at once.
            Bulk SMS marketing campaigns can be sent to users to notify them of
            offers, notifications, emergency information, updates, reminders for
            better customer experience, and much more..
          </p>
          <Button variant="gradient" className="mt-8 md:mt-[40px]">
            Read More
          </Button>
        </div>
        <div className="mt-10 md:mt-0">
          <Image
            src={AboutBulkSms}
            height="651"
            width="651"
            alt="election campaign"
          />
        </div>
      </section>

      <section className="py-[80px] container mx-auto md:py-[100px] flex flex-col px-4 lg:px-0 items-center">
        <p className="text-body text-center font-bold text-[#767C8C]">
          Bulk SMS{" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Offerings
          </span>
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-center max-w-3xl lg:max-w-[887px] mt-3">
          What We Offer In {""}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Bulk SMS
          </span>
        </h2>
        <p className="text-body text-[#474C59] mt-5 max-w-lg md:max-w-[591px] text-center">
          Campaign Nova delivers reliable, data-driven election campaigns with
          cutting-edge technology and AI-powered insights. Stay ahead and win
          with confidence.
        </p>
        <div className="flex flex-wrap justify-center gap-5 mt-6">
          {smsOffering &&
            smsOffering.map((item) => {
              return (
                <IndustryCard
                  title={item.title}
                  key={item.id}
                  icon={item.icon}
                  className="w-auto lg:basis-[calc(25%-20px)] md:basis-[calc(33.33%-20px)] sm:basis-[calc(50%-20px)] basis-[calc(100%-20px)]"
                />
              );
            })}
        </div>
      </section>

      <TestimonialSection />

      <section className="bg-[#F0F1F5] py-[80px] lg:py-[100px] px-4 lg:px-0 flex flex-col items-center">
        <h2 className="font-bold text-4xl text-center md:text-[40px]">
          {" "}
          Trusted by Leading Brands Worldwide
        </h2>
        <div className="flex gap-4 items-center md:justify-between justify-center flex-wrap mt-5 opacity-[0.48] container mx-auto">
          <IconDropbox />
          <IconFlexPort />
          <IconShopify />
          <IconSalesSoft />
          <IconAirbnb />
        </div>
      </section>

      <section className="py-[80px] container mx-auto md:py-[100px] flex flex-col px-4 lg:px-0 items-center">
        <p className="text-body text-center font-bold text-[#767C8C]">
          Bulk SMS{" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Offerings
          </span>
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-center max-w-3xl lg:max-w-[887px] mt-3 leading-[130%]">
          POWERFUL{" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            SMS DESIGN & FUNCTIONS
          </span>
        </h2>
        <p className="text-body text-[#474C59] mt-5 max-w-lg md:max-w-[591px] text-center">
          Smartly reinvented. for lawman with 100% mobile compatibility
        </p>

        <div className="flex flex-wrap justify-center gap-5 mt-6">
          {smsFucntion &&
            smsFucntion.map((item) => {
              return (
                <IndustryCard
                  title={item.title}
                  key={item.id}
                  icon={item.icon}
                  className="w-auto lg:basis-[calc(33.33%-20px)] md:basis-[calc(50%-20px)] basis-[calc(100%-20px)]"
                />
              );
            })}
        </div>
      </section>

      <WhyChooseUsSection />

      <SetUpCallSection />
    </div>
  );
};

export default BulkSmsTemplate;
