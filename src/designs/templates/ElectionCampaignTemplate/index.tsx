import Image from "next/image";
import { Button } from "@/designs/atoms/button";
import ElectionCampaignBg from "@/assets/images/ElectionBanner.png";
import OpinionPollImage from "@/assets/images/OpinionPollImg.png";
import SocialMediaImg from "@/assets/images/SocialMediaImg.png";
import DoorCampaignImg from "@/assets/images/DoorToDoorImg.png";
import IconGradientTick from "@/icons/IconGradientTick";
import IconGradientArrow from "@/icons/IconGradientArrow";
import ElectionWinnerCard from "@/designs/molecules/cards/ElectionWinnerCard";

import BallotImage from "@/assets/icons/Ballot.png";
import PoliticsImage from "@/assets/icons/Politics.png";
import NagarPalikaImage from "@/assets/icons/NagarPalika.png";
import CampaignImage from "@/assets/icons/NagarPalika.png";
import MLAImage from "@/assets/icons/MLA.png";
import MPImage from "@/assets/icons/MP.png";
import MayorImage from "@/assets/icons/Mayor.png";
import IconCheckSquare from "@/icons/IconCheckSquare";
import IconGradientCircle from "@/icons/IconGradientCircle";
import SarpanchIcon from "@/assets/icons/Sarpanch.png";
import IconGradientLine from "@/icons/IconGradientLine";
import IconPlayArrow from "@/icons/IconPlayArrow";
import { electionWinnerData } from "./utils";
import SetUpCallSection from "@/designs/organisms/set-up-call-section";
import Banner from "@/designs/organisms/banner";

const ElectionCampaignTemplate = () => {
  return (
    <div className="mt-12">
      {/* hero */}
      <Banner image={ElectionCampaignBg.src} content="Election Campaign" />

      {/* Types of Election We Are Covering*/}

      <section className="mx-auto px-4 lg:px-0 flex flex-col items-center pt-[60px] pb-[50px] md:pb-[100px] md:pt-[134px]">
        <p className="text-base font-bold text-[#474C59] max-w-3xl lg:max-w-[651px] text-center">
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Winning Campaigns
          </span>{" "}
          for Every Industry!
        </p>
        <h1 className="text-4xl lg:text-5xl font-bold text-center mt-4">
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Types of Election
          </span>{" "}
          We Are Covering
        </h1>
        <div className="mt-[64px] flex flex-col gap-6">
          <div className="flex items-start justify-center flex-wrap gap-8 md:gap-2">
            <div className="flex justify-center items-center flex-col gap-3">
              <div className="relative flex justify-center items-center flex-col">
                <IconGradientCircle />
                <Image
                  src={SarpanchIcon}
                  alt="sarpanch icon"
                  height="48"
                  width="48"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
                <IconGradientLine />
              </div>
              <IconPlayArrow />
              <p className="font-bold w-full lg:w-[127px] text-center text-lg bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Sarpanch
              </p>
            </div>

            <div className="flex justify-center items-center flex-col gap-3">
              <div className="relative flex justify-center items-center flex-col">
                <IconGradientCircle />
                <Image
                  src={BallotImage}
                  alt="sarpanch icon"
                  height="48"
                  width="48"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
                <IconGradientLine />
              </div>
              <IconPlayArrow />
              <p className="font-bold  w-full lg:w-[127px] text-center text-lg bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Gram Pradhan
              </p>
            </div>

            <div className="flex justify-center items-center flex-col gap-3">
              <div className="relative flex justify-center items-center flex-col">
                <IconGradientCircle />
                <Image
                  src={PoliticsImage}
                  alt="sarpanch icon"
                  height="48"
                  width="48"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
                <IconGradientLine />
              </div>
              <IconPlayArrow />
              <p className="font-bold  w-full lg:w-[127px] text-center text-lg bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Zila Panchayat Sadasya
              </p>
            </div>

            <div className="flex justify-center items-center flex-col gap-3">
              <div className="relative flex justify-center items-center flex-col">
                <IconGradientCircle />
                <Image
                  src={NagarPalikaImage}
                  alt="sarpanch icon"
                  height="48"
                  width="48"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
                <IconGradientLine />
              </div>
              <IconPlayArrow />
              <p className="font-bold  w-full lg:w-[127px] text-center text-lg bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Nagar Palika Parshad
              </p>
            </div>
          </div>

          <div className="flex justify-center items-start flex-wrap gap-8 md:gap-2">
            <div className="flex justify-center items-center flex-col gap-3">
              <div className="relative flex justify-center items-center flex-col">
                <IconGradientCircle />
                <Image
                  src={MayorImage}
                  alt="sarpanch icon"
                  height="48"
                  width="48"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
                <IconGradientLine />
              </div>
              <IconPlayArrow />
              <p className="font-bold w-full lg:w-[127px] text-center text-lg bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Mayor
              </p>
            </div>

            <div className="flex justify-center items-center flex-col gap-3">
              <div className="relative flex justify-center items-center flex-col">
                <IconGradientCircle />
                <Image
                  src={CampaignImage}
                  alt="sarpanch icon"
                  height="48"
                  width="48"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
                <IconGradientLine />
              </div>
              <IconPlayArrow />
              <p className="font-bold w-full lg:w-[127px] text-center text-lg bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Zila Panchayat Chairman
              </p>
            </div>

            <div className="flex justify-center items-center flex-col gap-3">
              <div className="relative flex justify-center items-center flex-col">
                <IconGradientCircle />
                <Image
                  src={MLAImage}
                  alt="sarpanch icon"
                  height="48"
                  width="48"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
                <IconGradientLine />
              </div>
              <IconPlayArrow />
              <p className="font-bold w-full lg:w-[127px] text-center text-lg bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                MLA
              </p>
            </div>

            <div className="flex justify-center items-center flex-col gap-3">
              <div className="relative flex justify-center items-center flex-col">
                <IconGradientCircle />
                <Image
                  src={MPImage}
                  alt="sarpanch icon"
                  height="48"
                  width="48"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
                <IconGradientLine />
              </div>
              <IconPlayArrow />
              <p className="font-bold w-full lg:w-[127px] text-center text-lg bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                MP
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Digital Strategies Elevate Election Campaign*/}

      <section className="mx-auto bg-[#F4F6FC] flex flex-col items-center py-12 px-5 md:py-[100]">
        <h1 className="text-3xl lg:text-[32px] font-bold text-center">
          How{" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Digital Strategies Elevate
          </span>{" "}
          Election Campaigns
        </h1>

        <ul className="mt-[60px] flex flex-col gap-3 px-0 md:px-[100] lg:px-[190px]">
          <li className="flex gap-6 items-center">
            <IconCheckSquare />{" "}
            <p className="text-lg text-[#474C59] font-normal">
              <span className="font-semibold">AI-Driven Voter Insights: </span>
              Leverage AI analytics to understand voter behavior, predict
              trends, and craft data-backed strategies.
            </p>
          </li>
          <li className="flex gap-6 items-center">
            <IconCheckSquare />{" "}
            <p className="text-lg text-[#242423] font-normal">
              <span className="font-semibold">Geo-Targeted Outreach: </span>Use
              location-based targeting to deliver campaign messages to specific
              communities, ensuring relevant engagement.
            </p>
          </li>
          <li className="flex gap-6 items-center">
            <IconCheckSquare />{" "}
            <p className="text-lg text-[#242423] font-normal">
              <span className="font-semibold">Multi-Channel Engagement: </span>
              Integrate social media, email marketing, and digital ads for a
              comprehensive voter outreach strategy.
            </p>
          </li>
          <li className="flex gap-6 items-center">
            <IconCheckSquare />{" "}
            <p className="text-lg text-[#242423] font-normal">
              <span className="font-semibold">
                Opinion Polling & Sentiment Analysis:{" "}
              </span>
              Monitor voter sentiment in real time through digital polls and
              social listening tools to refine campaign messaging.{" "}
            </p>
          </li>
          <li className="flex gap-6 items-center">
            <IconCheckSquare />{" "}
            <p className="text-lg text-[#242423] font-normal">
              <span className="font-semibold">Automated Follow-Ups: </span>
              Utilize automation to send reminders about rallies, debates, and
              voting deadlines, keeping supporters engaged.{" "}
            </p>
          </li>
          <li className="flex gap-6 items-center">
            <IconCheckSquare />{" "}
            <p className="text-lg text-[#242423] font-normal">
              <span className="font-semibold">Geo-Targeted Outreach: </span>
              Use location-based targeting to deliver campaign messages to
              specific communities, ensuring relevant engagement.{" "}
            </p>
          </li>
        </ul>
      </section>

      {/* powerful election campaign*/}

      <section className="container mx-auto flex flex-col items-center pt-[60px] md:pt-[100] px-5">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold  text-center">
          Powerful{" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Election Campaigns
          </span>{" "}
        </h1>
        <p className="text-lg text-[#474C59] max-w-3xl lg:max-w-[651px] text-center mt-3">
          Campaign Nova, we power up your campaign with expert planning, digital
          outreach, and impactful messaging to connect with voters and turn
          support into success
        </p>

        {/* Opinion Poll */}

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
              <li className="flex gap-3 items-center jusitfy-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Gauge Public Opinion – </span>
                  Know what matters to voters
                </p>
              </li>
              <li className="flex gap-3 items-center jusitfy-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Predict Trends – </span>Stay
                  ahead of shifts in sentiment.
                </p>
              </li>
              <li className="flex gap-3 items-center jusitfy-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">
                    Identify Key Voter Groups –{" "}
                  </span>
                  Focus on the right audience.
                </p>
              </li>
            </ul>
            <div className="flex items-center jusitfy-center gap-3 mt-8">
              <p className="font-medium text-body bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Learn More
              </p>
              <IconGradientArrow />
            </div>
          </div>
          <div className="mt-10 md:mt-0">
            <Image
              src={OpinionPollImage}
              height="477"
              width="646"
              alt="election campaign"
            />
          </div>
        </div>

        {/* Social media management */}

        <div className="items-center grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[64px] px-4 lg:px-0 pt-[90px]">
          <div className="mt-10 md:mt-0">
            <Image
              src={SocialMediaImg}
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
              <li className="flex gap-3 items-center jusitfy-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Gauge Public Opinion – </span>
                  Know what matters to voters
                </p>
              </li>
              <li className="flex gap-3 items-center jusitfy-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Predict Trends – </span>Stay
                  ahead of shifts in sentiment.
                </p>
              </li>
              <li className="flex gap-3 items-center jusitfy-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">
                    Identify Key Voter Groups –{" "}
                  </span>
                  Focus on the right audience.
                </p>
              </li>
            </ul>
            <div className="flex items-center jusitfy-center gap-3 mt-8">
              <p className="font-medium text-body bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Learn More
              </p>
              <IconGradientArrow />
            </div>
          </div>
        </div>

        {/* Door to door campaign */}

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
              <li className="flex gap-3 items-center jusitfy-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Gauge Public Opinion – </span>
                  Know what matters to voters
                </p>
              </li>
              <li className="flex gap-3 items-center jusitfy-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">Predict Trends – </span>Stay
                  ahead of shifts in sentiment.
                </p>
              </li>
              <li className="flex gap-3 items-center jusitfy-center">
                <IconGradientTick />{" "}
                <p className="text-lg text-[#474C59] font-normal">
                  <span className="font-semibold">
                    Identify Key Voter Groups –{" "}
                  </span>
                  Focus on the right audience.
                </p>
              </li>
            </ul>
            <div className="flex items-center jusitfy-center gap-3 mt-8">
              <p className="font-medium text-body bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Learn More
              </p>
              <IconGradientArrow />
            </div>
          </div>

          <div className="mt-10 md:mt-0">
            <Image
              src={DoorCampaignImg}
              height="477"
              width="646"
              alt="election campaign"
            />
          </div>
        </div>

        <Button variant="gradient" className="my-12 md:my-[64px]">
          Load More
        </Button>
      </section>
      {/* our election winners */}
      <section className="container mx-auto flex flex-col gap-12 md:gap-[64px] items-center px-4 py-[50px] md:py-[100]">
        <h1 className="text-4xl md:text-5xl text-center md:text-start font-bold">
          Our{" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Election Winners
          </span>{" "}
        </h1>
        <div className="container w-full items-center mx-auto grid grid-cols-[repeat(auto-fill,minmax(290px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(411px,1fr))] gap-6">
          {electionWinnerData &&
            electionWinnerData.map((item) => {
              return (
                <ElectionWinnerCard
                  key={item.id}
                  title={item.title}
                  img={item.img}
                />
              );
            })}
        </div>
      </section>

      {/* Scedule a call */}
      <SetUpCallSection />
    </div>
  );
};

export default ElectionCampaignTemplate;
