import Image from "next/image";
import IndustriesBg from "@/assets/images/IndustriesBg.png";
import ScheduleCallImage from "@/assets/images/ScheduleCall.png";
import IconGradientCall from "@/icons/IconGradientCall";
import ElectionCampaign from "@/assets/images/ElectionCampaign.png";
import AIImg from "@/assets/images/AI-Image.png";
import BulkSmsImg from "@/assets/images/BulkSms.png";
import CustomDevelopmentImg from "@/assets/images/CustomDevelopment.png";
import { Button } from "@/designs/atoms/button";
import IconGradientArrow from "@/icons/IconGradientArrow";
import IconGradientTick from "@/icons/IconGradientTick";
import AIImage from "@/assets/icons/AI.png";
import BankingImage from "@/assets/icons/Banking.png";
import EcommerceImage from "@/assets/icons/e-comm.png";
import Educationmage from "@/assets/icons/education.png";
import ItImage from "@/assets/icons/It.png";
import NgoImage from "@/assets/icons/ngos.png";
import HospitalsImage from "@/assets/icons/hispitals.png";
import RealEstateImage from "@/assets/icons/real-estate.png";
import MarketingImage from "@/assets/icons/marketing.png";
import TourismImage from "@/assets/icons/tourism.png";
import Customer1 from "@/assets/images/Customer1.png";
import Customer2 from "@/assets/images/Customer2.png";
import IconStar from "@/icons/IconStar";

const IndustriesTemplate = () => {
  return (
    <div className="mt-[94px] md:mt-[113px]">
      {/* hero */}
      <section
        style={{
          backgroundImage: `url(${IndustriesBg.src})`,

          width: "100%",
        }}
        className="h-64 md:h-[452px] mt-[80px] w-full bg-cover bg-center bg-no-repeat"
      ></section>

      {/* section-2*/}

      <section className="container mx-auto flex flex-col items-center pt-[60px] md:pt-[100] px-5">
        <p className="text-center">
          {" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Winning Campaigns for Every Industry!
          </span>{" "}
          for Every Industry!{" "}
        </p>
        <h1 className="text-3xl md:text-4xl mt-6 lg:text-5xl font-bold text-center max-w-[887px]">
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Industry-Specific
          </span>{" "}
          Election Campaigns That Drive Results
        </h1>
        <p className="text-lg text-[#474C59] max-w-3xl lg:max-w-[651px] text-center mt-8">
          Industry-Specific Election Campaigns That Drive Results No matter your
          industry, Campaign Nova delivers tailored election campaigns designed
          for success!
        </p>

        <div className="flex gap-16 flex-wrap items-center justify-center mt-16 px-4">
          <ul>
            <li className="flex flex-col justify-center items-center gap-6 text-sm text-black text-medium">
              <Image
                src={AIImage}
                height="48"
                width="48"
                alt="industries-logo"
              />{" "}
              <span className="">Artificial Intelligence</span>
            </li>
          </ul>
          <ul>
            <li className="flex flex-col justify-center items-center gap-6 text-sm text-black text-medium">
              <Image
                src={BankingImage}
                height="48"
                width="48"
                alt="industries-logo"
              />{" "}
              <span className="">Banking</span>
            </li>
          </ul>
          <ul>
            <li className="flex flex-col justify-center items-center gap-6 text-sm text-black text-medium">
              <Image
                src={EcommerceImage}
                height="48"
                width="48"
                alt="industries-logo"
              />{" "}
              <span className="">E-commerce</span>
            </li>
          </ul>
          <ul>
            <li className="flex flex-col justify-center items-center gap-6 text-sm text-black text-medium">
              <Image
                src={Educationmage}
                height="48"
                width="48"
                alt="industries-logo"
              />{" "}
              <span className="">Education</span>
            </li>
          </ul>
          <ul>
            <li className="flex flex-col justify-center items-center gap-6 text-sm text-black text-medium">
              <Image
                src={ItImage}
                height="48"
                width="48"
                alt="industries-logo"
              />{" "}
              <span className="">IT</span>
            </li>
          </ul>
          <ul>
            <li className="flex flex-col justify-center items-center gap-6 text-sm text-black text-medium">
              <Image
                src={NgoImage}
                height="48"
                width="48"
                alt="industries-logo"
              />{" "}
              <span className="">NGO&apos;s</span>
            </li>
          </ul>
          <ul>
            <li className="flex flex-col justify-center items-center gap-6 text-sm text-black text-medium">
              <Image
                src={HospitalsImage}
                height="48"
                width="48"
                alt="industries-logo"
              />{" "}
              <span className="">Hospitals</span>
            </li>
          </ul>
          <ul>
            <li className="flex flex-col justify-center items-center gap-6 text-sm text-black text-medium">
              <Image
                src={RealEstateImage}
                height="48"
                width="48"
                alt="industries-logo"
              />{" "}
              <span className="">Real Estate</span>
            </li>
          </ul>
          <ul>
            <li className="flex flex-col justify-center items-center gap-6 text-sm text-black text-medium">
              <Image
                src={MarketingImage}
                height="48"
                width="48"
                alt="industries-logo"
              />{" "}
              <span className="">Advertising and Marketing</span>
            </li>
          </ul>{" "}
          <ul>
            <li className="flex flex-col justify-center items-center gap-6 text-sm text-black text-medium">
              <Image
                src={TourismImage}
                height="48"
                width="48"
                alt="industries-logo"
              />{" "}
              <span className="">Travel and Tourism</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Artificial Intelligence */}
      <section className="container mx-auto md:gap-[64px] px-4 lg:px-0 my-[80px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[64px] px-4 lg:px-0 mt-[64px]">
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-3xl md:text-[40px] text-center md:text-start font-bold">
              Artificial Intelligence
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
          <div className="md:mt-0 flex items-start">
            <Image
              src={AIImg}
              height="477"
              width="646"
              alt="election campaign"
            />
          </div>
        </div>
      </section>

      {/* Customer experience*/}

      <section className="bg-[#F4F6FC] mx-auto flex flex-col items-center py-[60px] md:py-[100] px-5">
        <h4 className="text-2xl md:text-3xl mt-6 lg:text-[32px] font-bold text-center max-w-[887px]">
          Best Customer Experience In The Industry
        </h4>
        <div className="flex flex-wrap items-center justify-center gap-6 mt-16">
          <ul>
            <li className="flex flex-col items-center">
              <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent text-4xl md:text-5xl font-bold">
                100+
              </span>{" "}
              <span>Completed Projects</span>
            </li>
          </ul>
          <ul>
            <li className="flex flex-col items-center">
              <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent text-4xl md:text-5xl font-bold">
                600%
              </span>{" "}
              <span>Return on Investment</span>
            </li>
          </ul>
          <ul>
            <li className="flex flex-col items-center">
              <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent text-4xl md:text-5xl font-bold">
                2K
              </span>{" "}
              <span>Global download</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-[#222222] mx-auto flex flex-col items-center py-[60px] md:py-[100] px-5">
        <h2 className="text-4xl mt-6 lg:text-5xl font-bold text-center text-[#FFFFFF]">
          What Our{" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent text-5xl font-bold">
            Clients Say
          </span>
        </h2>
        <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-12">
          <div className="p-6 bg-white rounded-lg flex flex-col">
            <Image
              src={Customer1}
              alt="customer-image"
              height={200}
              width={200}
            />
            <div className="flex gap-1 mt-4">
              <IconStar />
              <IconStar />

              <IconStar />

              <IconStar />

              <IconStar />
            </div>
            <p className="mt-6 text-[#133240] text-md md:text-lg">
              Campaign Nova transformed our election campaign! Their strategic
              approach and seamless execution helped us connect with the right
              audience and maximize our outreach. Highly recommended!
            </p>
            <h4 className="mt-6 bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent font-semibold text-lg md:text-2xl">
              Nina Gupta
            </h4>
            <span className="mt-4 text-[#242423] text-sm">
              Political Consultant
            </span>
          </div>
          <div className="p-6 bg-white rounded-lg flex flex-col">
            <Image
              src={Customer2}
              alt="customer-image"
              height={200}
              width={200}
            />
            <div className="flex gap-1 mt-4">
              <IconStar />
              <IconStar />

              <IconStar />

              <IconStar />

              <IconStar />
            </div>
            <p className="mt-6 text-[#133240] text-md mdtext-lg">
              Campaign Nova transformed our election campaign! Their strategic
              approach and seamless execution helped us connect with the right
              audience and maximize our outreach. Highly recommended!
            </p>
            <h4 className="mt-6 bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent font-semibold text-lg md:text-2xl">
              Mark T
            </h4>
            <span className="mt-4 text-[#242423] text-sm">
              Campaign Director
            </span>
          </div>
        </div>
      </section>

      {/* powerful election */}

      <section className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[64px] px-4 lg:px-0 my-[80px]">
        <div className="flex flex-col items-center md:items-start">
          <p className="text-base">
            <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
              Your Victory
            </span>{" "}
            Starts Here!
          </p>
          <h1 className="text-3xl md:text-5xl text-center md:text-start font-bold max-w-lg lg:max-w-[680px]">
            Powerful{" "}
            <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
              Election Campaign
            </span>
          </h1>
          <p className="text-lg text-center md:text-start text-[#767C8C] w-full md:max-w-[565px] mt-6">
            Elections are won with strategy, not just promises. At Campaign
            Nova, we power up your campaign with expert planning, digital
            outreach, and impactful messaging to connect with voters and turn
            support into success Whether you&apos;re a first-time candidate or a
            seasoned leader, we provide the tools and expertise to run a
            seamless, high-impact campaign. Let’s make your vision a
            reality—because every vote matters!
          </p>
          <Button variant="gradient" className="mt-8 md:mt-[40px]">
            Read More
          </Button>
        </div>
        <div className="mt-10 md:mt-0">
          <Image
            src={ElectionCampaign}
            height="651"
            width="651"
            alt="election campaign"
          />
        </div>
      </section>

      {/* Bulk SMS Solutions */}

      <section className="container mx-auto items-center md:items-start grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[64px] px-4 lg:px-0 my-[80px]">
        <div className="hidden md:block">
          <Image
            src={BulkSmsImg}
            height="651"
            width="651"
            alt="election campaign"
          />
        </div>
        <div className="flex flex-col justify-center items-center md:items-start">
          <p className="text-base">
            <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
              Influence Faster
            </span>{" "}
            Reach More!
          </p>
          <h1 className="text-4xl md:text-5xl text-center md:text-start font-bold">
            <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
              Bulk SMS{" "}
            </span>
            Solutions
          </h1>
          <p className="text-lg text-[#767C8C] text-center md:text-start max-w-lg md:max-w-[565px] mt-5 md:t-10">
            Get your message across instantly with Campaign Nova’s Bulk SMS
            service! Engage voters, mobilize supporters, and drive action with
            just one click. Reach voters instantly with Campaign Nova’s Bulk SMS
            service! Fast, reliable, and effective—get your message delivered in
            seconds. Boost engagement and win more support today
          </p>
          <Button variant="gradient" className="mt-[40px]">
            Read More
          </Button>
        </div>
        <div className="block md:hidden mt-6">
          <Image
            src={BulkSmsImg}
            height="651"
            width="651"
            alt="election campaign"
          />
        </div>
      </section>

      {/* Custom Development Solutions */}

      <section className="container mx-auto items-center md:items-start grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[64px] px-4 lg:px-0 my-[80px]">
        <div className="hidden md:block">
          <Image
            src={CustomDevelopmentImg}
            height="651"
            width="651"
            alt="election campaign"
          />
        </div>
        <div className="flex flex-col items-center md:items-start">
          <p className="text-base">
            <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
              Build. Innovate.
            </span>
            Win
          </p>
          <h1 className="text-4xl text-center md:text-start md:text-5xl font-bold">
            Custom{" "}
            <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
              Development{" "}
            </span>
            Solutions
          </h1>
          <p className="text-lg text-center md:text-start text-[#767C8C] text-center md:text-start max-w-lg md:max-w-[565px] mt-5 md:t-10">
            Take your campaign to the next level with Campaign Nova’s expert
            development services! From websites to mobile apps, we create
            high-performance digital solutions tailored to your needs. Engage
            voters, streamline operations, and stay ahead of the competition.
            Whether you need a dynamic website, a voter management system, or
            interactive tools, we’ve got you covered. Stay ahead of the
            competition with cutting-edge technology designed for success. Let’s
            build something great together!
          </p>
          <Button variant="gradient" className="mt-[40px]">
            Read More
          </Button>
        </div>
        <div className="block md:hidden mt-12">
          <Image
            src={CustomDevelopmentImg}
            height="651"
            width="651"
            alt="election campaign"
          />
        </div>
      </section>

      {/* Scedule a call */}
      <section className="bg-[#F4F6FC] overflow-hidden flex flex-col gap-5 md:flex-row items-center justify-center md:gap-[80px] pt-12 pb-0 sm:py-12 px-5">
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
      </section>
    </div>
  );
};

export default IndustriesTemplate;
