import Image from "next/image";
import DevelopmentBg from "@/assets/images/development.png";
import VoiceCall from "@/assets/icons/VoiceCall.png";
import AudioImg from "@/assets/icons/Audio.png";
import CallRecordImg from "@/assets/icons/CallRecord.png";
import AIImg from "@/assets/images/AI.png";
import SaasImg from "@/assets/images/SaaS.png";

import WebScrapping from "@/assets/images/WebScrapping.png";

import AppDev from "@/assets/images/AppDev.png";

import WebDevImg from "@/assets/images/WebDev.png";

import PowerBI from "@/assets/images/PowerBI.png";

import MachineLearning from "@/assets/images/MachineLearning.png";

import Banner from "@/designs/organisms/banner";
import IconGradientArrow from "@/icons/IconGradientArrow";
import IconGradientTick from "@/icons/IconGradientTick";
import ScheduleCall from "@/designs/organisms/ScheduleCall";
import TestimonialSection from "@/designs/organisms/testimonial-section";
import { advantagesList } from "./utils";
import AdvantagesCard from "@/designs/molecules/cards/AdvantagesCard";

const DevelopmentTemplate = () => {
  return (
    <div className="mt-[94px] md:mt-[113px]">
      {/* hero */}

      <Banner image={DevelopmentBg.src} content="Development" />

      {/* Customer experience*/}

      <section className="mx-auto flex flex-col items-center py-[60px] md:py-[100] px-5">
        <div className="flex flex-wrap items-center justify-center gap-6">
          <ul>
            <li className="flex flex-col items-center gap-8">
              <Image src={VoiceCall} height={49} width={59} alt="call record" />
              <h4 className="text-5xl font-bold">1.5M</h4>
              <p className="text-lg">Total Bulk Voice Call Powered</p>
            </li>
          </ul>
          <ul>
            <li className="flex flex-col items-center gap-8">
              <Image
                src={CallRecordImg}
                height={48}
                width={48}
                alt="call record"
              />
              <h4 className="text-5xl font-bold">2.1M</h4>
              <p className="text-lg">Total Autodialing in a single day</p>
            </li>
          </ul>
          <ul>
            <li className="flex flex-col items-center gap-8">
              <Image src={AudioImg} height={48} width={64} alt="call record" />
              <h4 className="text-5xl font-bold">1.8M</h4>
              <p className="text-lg">Total Calls Records in a single day</p>
            </li>
          </ul>
        </div>
      </section>

      {/* powerful election campaign*/}

      <section className="container mx-auto flex flex-col items-center pt-[60px] md:pt-[100] px-5">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold  text-center">
          Custom{" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Development Solutions
          </span>{" "}
          for Your Needs
        </h1>
        <p className="text-lg text-[#474C59] max-w-3xl lg:max-w-[651px] text-center mt-3">
          At Campaign Nova, we offer cutting-edge development services,
          including website design, app development, and custom software
          solutions.
        </p>

        {/* AI */}

        <div className="items-center grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[64px] px-4 lg:px-0 mt-[64px]">
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-3xl md:text-[40px] text-center md:text-start font-bold">
              Opinion Poll
            </h1>
            <p className="text-2xl text-center md:text-start text-[#474C59] w-full md:max-w-[565px] mt-3">
              Opinion polls are a powerful tool in any election campaign,
              providing real-time insights into voter sentiment and preferences.
            </p>

            <ul className="mt-5 flex flex-col gap-3">
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Gauge Public Opinion – </span>
                  Know what matters to voters
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Predict Trends – </span>Stay
                  ahead of shifts in sentiment.
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">
                    Identify Key Voter Groups –{" "}
                  </span>
                  Focus on the right audience.
                </p>
              </li>
            </ul>
            <div className="flex items-center justify-center gap-3 mt-8">
              <p className="font-medium text-body bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Learn More
              </p>
              <IconGradientArrow />
            </div>
          </div>
          <div className="mt-10 md:mt-0">
            <Image
              src={AIImg}
              height="477"
              width="646"
              alt="election campaign"
            />
          </div>
        </div>

        {/* SaaS */}

        <div className="items-center grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[64px] px-4 lg:px-0 pt-[90px]">
          <div className="mt-10 md:mt-0">
            <Image
              src={SaasImg}
              height="477"
              width="646"
              alt="election campaign"
            />
          </div>
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-3xl md:text-[40px] text-center md:text-start font-bold">
              Social Media Management
            </h1>
            <p className="text-2xl text-center md:text-start text-[#474C59] w-full md:max-w-[565px] mt-3">
              Opinion polls are a powerful tool in any election campaign,
              providing real-time insights into voter sentiment and preferences.
            </p>

            <ul className="mt-5 flex flex-col gap-3">
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Gauge Public Opinion – </span>
                  Know what matters to voters
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Predict Trends – </span>Stay
                  ahead of shifts in sentiment.
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">
                    Identify Key Voter Groups –{" "}
                  </span>
                  Focus on the right audience.
                </p>
              </li>
            </ul>
            <div className="flex items-center justify-center gap-3 mt-8">
              <p className="font-medium text-body bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Learn More
              </p>
              <IconGradientArrow />
            </div>
          </div>
        </div>

        {/* WebScrapping */}

        <div className="items-center grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[64px] px-4 lg:px-0 pt-[90px]">
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-3xl md:text-[40px] text-center md:text-start font-bold">
              Door-To-Door Campaign
            </h1>
            <p className="text-2xl text-center md:text-start text-[#474C59] w-full md:max-w-[565px] mt-3">
              Opinion polls are a powerful tool in any election campaign,
              providing real-time insights into voter sentiment and preferences.
            </p>

            <ul className="mt-5 flex flex-col gap-3">
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Gauge Public Opinion – </span>
                  Know what matters to voters
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Predict Trends – </span>Stay
                  ahead of shifts in sentiment.
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">
                    Identify Key Voter Groups –{" "}
                  </span>
                  Focus on the right audience.
                </p>
              </li>
            </ul>
            <div className="flex items-center justify-center gap-3 mt-8">
              <p className="font-medium text-body bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Learn More
              </p>
              <IconGradientArrow />
            </div>
          </div>

          <div className="mt-10 md:mt-0">
            <Image
              src={WebScrapping}
              height="477"
              width="646"
              alt="election campaign"
            />
          </div>
        </div>

        {/* Web Development */}

        <div className="items-center grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[64px] px-4 lg:px-0 pt-[90px]">
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-3xl md:text-[40px] text-center md:text-start font-bold">
              Door-To-Door Campaign
            </h1>
            <p className="text-2xl text-center md:text-start text-[#474C59] w-full md:max-w-[565px] mt-3">
              Opinion polls are a powerful tool in any election campaign,
              providing real-time insights into voter sentiment and preferences.
            </p>

            <ul className="mt-5 flex flex-col gap-3">
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Gauge Public Opinion – </span>
                  Know what matters to voters
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Predict Trends – </span>Stay
                  ahead of shifts in sentiment.
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">
                    Identify Key Voter Groups –{" "}
                  </span>
                  Focus on the right audience.
                </p>
              </li>
            </ul>
            <div className="flex items-center justify-center gap-3 mt-8">
              <p className="font-medium text-body bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Learn More
              </p>
              <IconGradientArrow />
            </div>
          </div>

          <div className="mt-10 md:mt-0">
            <Image
              src={WebDevImg}
              height="477"
              width="646"
              alt="election campaign"
            />
          </div>
        </div>

        {/* App Development */}

        <div className="items-center grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[64px] px-4 lg:px-0 pt-[90px]">
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-3xl md:text-[40px] text-center md:text-start font-bold">
              Door-To-Door Campaign
            </h1>
            <p className="text-2xl text-center md:text-start text-[#474C59] w-full md:max-w-[565px] mt-3">
              Opinion polls are a powerful tool in any election campaign,
              providing real-time insights into voter sentiment and preferences.
            </p>

            <ul className="mt-5 flex flex-col gap-3">
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Gauge Public Opinion – </span>
                  Know what matters to voters
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Predict Trends – </span>Stay
                  ahead of shifts in sentiment.
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">
                    Identify Key Voter Groups –{" "}
                  </span>
                  Focus on the right audience.
                </p>
              </li>
            </ul>
            <div className="flex items-center justify-center gap-3 mt-8">
              <p className="font-medium text-body bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Learn More
              </p>
              <IconGradientArrow />
            </div>
          </div>

          <div className="mt-10 md:mt-0">
            <Image
              src={AppDev}
              height="477"
              width="646"
              alt="election campaign"
            />
          </div>
        </div>

        {/* Power BI */}

        <div className="items-center grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[64px] px-4 lg:px-0 pt-[90px]">
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-3xl md:text-[40px] text-center md:text-start font-bold">
              Door-To-Door Campaign
            </h1>
            <p className="text-2xl text-center md:text-start text-[#474C59] w-full md:max-w-[565px] mt-3">
              Opinion polls are a powerful tool in any election campaign,
              providing real-time insights into voter sentiment and preferences.
            </p>

            <ul className="mt-5 flex flex-col gap-3">
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Gauge Public Opinion – </span>
                  Know what matters to voters
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Predict Trends – </span>Stay
                  ahead of shifts in sentiment.
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">
                    Identify Key Voter Groups –{" "}
                  </span>
                  Focus on the right audience.
                </p>
              </li>
            </ul>
            <div className="flex items-center justify-center gap-3 mt-8">
              <p className="font-medium text-body bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Learn More
              </p>
              <IconGradientArrow />
            </div>
          </div>

          <div className="mt-10 md:mt-0">
            <Image
              src={PowerBI}
              height="477"
              width="646"
              alt="election campaign"
            />
          </div>
        </div>

        {/* Machine Learning */}

        <div className="items-center grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[64px] px-4 lg:px-0 pt-[90px]">
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-3xl md:text-[40px] text-center md:text-start font-bold">
              Door-To-Door Campaign
            </h1>
            <p className="text-2xl text-center md:text-start text-[#474C59] w-full md:max-w-[565px] mt-3">
              Opinion polls are a powerful tool in any election campaign,
              providing real-time insights into voter sentiment and preferences.
            </p>

            <ul className="mt-5 flex flex-col gap-3">
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Gauge Public Opinion – </span>
                  Know what matters to voters
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Predict Trends – </span>Stay
                  ahead of shifts in sentiment.
                </p>
              </li>
              <li className="flex gap-3 items-center justify-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">
                    Identify Key Voter Groups –{" "}
                  </span>
                  Focus on the right audience.
                </p>
              </li>
            </ul>
            <div className="flex items-center justify-center gap-3 mt-8">
              <p className="font-medium text-body bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Learn More
              </p>
              <IconGradientArrow />
            </div>
          </div>

          <div className="mt-10 md:mt-0">
            <Image
              src={MachineLearning}
              height="477"
              width="646"
              alt="election campaign"
            />
          </div>
        </div>
      </section>

      {/* Advantages of Campaign Nova */}
      <section className="bg-[#F4F6FC] py-[80px] px-4 md:py-[100px] flex flex-col px-4 lg:px-0 items-center">
        <p className="text-body text-center font-bold text-[#767C8C]">
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Why Choose Us{" "}
          </span>
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-center max-w-3xl lg:max-w-[887px] mt-3">
          Advantages Of{" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Camapign Nova{" "}
          </span>
        </h1>
        <p className="text-body text-[#474C59] mt-5 max-w-lg md:max-w-[591px] text-center">
          Campaign Nova delivers reliable, data-driven election campaigns with
          cutting-edge technology and AI-powered insights. Stay ahead and win
          with confidence.
        </p>
        <div className="container grid mt-[64px] grid-cols-[repeat(auto-fit,_minmax(280px,_1fr))] md:grid-cols-[repeat(auto-fit,_minmax(340px,_1fr))] gap-10">
          {advantagesList &&
            advantagesList.map((item) => {
              return (
                <AdvantagesCard
                  key={item.id}
                  title={item.title}
                  image={item.image}
                  para={item.description}
                />
              );
            })}
        </div>
      </section>

      {/* Scedule a call */}
      {/* <section className="bg-[#F4F6FC] overflow-hidden flex flex-col gap-5 md:flex-row items-center justify-center md:gap-[80px] pt-12 pb-0 sm:py-12 px-5">
        <div className="flex flex-col w-full md:max-w-[565px] gap-5">
          <h1 className="text-3xl md:text-[32px] text-center md:text-start font-bold">
            Find Out How Campaign Nova Can Work For You.{" "}
            <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
              Set Up A Call
            </span>
          </h1>
          <p className="text-lg text-center md:text-start text-[#474C59]">
            Let Campaign Nova help you connect, engage, and win with powerful
            campaign strategies.
          </p>
          <div className="flex flex-col md:flex-row justify-center md:justify-start items-center gap-3">
            <div className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] text-white border font-medium text-[#222222] h-[48px] p-[1px] rounded-lg cursor-pointer ml-1">
              <div className="flex gap-3 px-5 py-2 items-center bg-white w-full h-full rounded-lg">
                <p className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] text-base bg-clip-text text-transparent">
                  911234512345
                </p>
                <IconGradientCall />
              </div>
            </div>

            <p>OR</p>
            <Button variant="gradient" className="p-0 py-6 px-6">
              Schedule A Call
            </Button>
          </div>
        </div>

        <Image
          src={ScheduleCallImage}
          alt="schedule a call"
          height="565"
          width="426"
          className="object-cover"
        />
      </section> */}

      {/* Testimonial Section */}

      <TestimonialSection />

      {/* Scedule a call */}
      <ScheduleCall />
    </div>
  );
};

export default DevelopmentTemplate;
