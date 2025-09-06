"use client";
import { Button } from "@/designs/atoms/button";
import Image from "next/image";
import HeroImage from "@/assets/images/HeroImage.png";
import ElectionCampaign from "@/assets/images/ElectionCampaign.png";
import BulkSmsImg from "@/assets/images/BulkSms.png";
import CustomDevelopmentImg from "@/assets/images/CustomDevelopment.png";
import IconDropbox from "@/icons/IconDropbox";
import IconFlexPort from "@/icons/IconFlexPort";
import IconShopify from "@/icons/IconShopify";
import IconAirbnb from "@/icons/IconAirbnb";
import IconSalesSoft from "@/icons/IconSalessoft";
import BlogCard from "@/designs/molecules/cards/blog-card";
import IndsutryCard from "@/designs/molecules/cards/IndustryCard";
import { industryData } from "./utils";
import { industryDatatype } from "./interface";
import HomepageCarousel from "@/designs/molecules/Carousels/HomepageCarousel";
import { useGetAllBlogs } from "@/hooks/api/useCmsService";

const HomepageTemplate = () => {
  const { data: blogList } = useGetAllBlogs(1, "", "all");

  return (
    <div className="mt-12">
      {/* hero */}
      <section className="pt-[80px] pb-8 px-4 lg:px-0 lg:pb-0">
        <div className="flex flex-col items-center relative h-auto lg:h-[820px]">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-center max-w-3xl lg:max-w-[864px]">
            Empowering Campaigns With Innovation
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-[#474C59] text-center mt-6 max-w-xl lg:max-w-[680px]">
            Transform your election campaigns with our cutting-edge software
            solutions and strategic marketing expertise.
          </p>
          <div className="flex flex-col justify-center md:flex-row lg:flex-row mt-12 gap-4">
            <Button variant={"gradient"} className="p-0 py-6 px-6">
              Start Free Trial
            </Button>

            <div className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] text-white border font-medium text-[#222222] h-[48px] p-[1px] rounded-lg cursor-pointer">
              <div className="flex gap-2 px-5 py-2 items-center bg-white w-full h-full rounded-md">
                <p className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                  Get a Demo
                </p>
              </div>
            </div>

            <div className="hidden lg:block absolute bottom-20">
              <Image src={HeroImage} height="700" width="1439" alt="" />
            </div>
          </div>
          <div className="block lg:hidden">
            <Image src={HeroImage} height="700" width="1439" alt="" />
          </div>
        </div>
      </section>

      {/* section-2 */}
      <section
        className="flex flex-col items-center bg-[#F0F1F5]
 py-[80px] px-4 lg:px-0  lg:py-[100px]"
      >
        <p className="text-base">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Campaign Nova
          </span>{" "}
        </p>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold  max-w-3xl lg:max-w-[864px] text-center">
          Revolutionizing{" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Election Campaign
          </span>{" "}
          Strategies
        </h1>
        <p className="text-lg text-[#767C8C] max-w-3xl lg:max-w-[680px] text-center mt-6">
          At Campaign Nova, we specialize in transforming the way election
          campaigns and political organizations operate. By blending
          cutting-edge technology with strategic marketing, we deliver
          customized solutions that drive results.
        </p>

        <div className="relative flex justify-center items-center w-full mt-8">
          <HomepageCarousel />
        </div>
      </section>

      {/* Powerful Election Campaigns */}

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
      {/* Book Now */}
      <section className="bg-[#000000] py-[70px] md:py-[100px] flex flex-col items-center mb-2 py-4">
        <h2 className="text-white text-center md:text-start font-bold text-3xl md:text-[40px]">
          {" "}
          Win More Votes with Campaign Nova
        </h2>
        <Button variant="gradient" className="mt-8">
          Book Now
        </Button>
      </section>

      {/* Industry-Specific Election Campaigns */}
      <section className="py-[80px] px-4 md:py-[100px] flex flex-col px-4 lg:px-0 items-center">
        <p className="text-body text-center font-bold text-[#767C8C]">
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Winning Campaigns{" "}
          </span>
          for Every Industry!
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-center max-w-3xl lg:max-w-[887px] mt-3">
          Read Our{" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Industry-Specific{" "}
          </span>
          Election Campaigns That Drive Results
        </h1>
        <p className="text-body text-[#474C59] mt-5 max-w-lg md:max-w-[591px] text-center">
          No matter your industry, Campaign Nova delivers tailored election
          campaigns designed for success!
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-6">
          {industryData &&
            industryData.map((item: industryDatatype) => {
              return (
                <IndsutryCard
                  title={item.title}
                  key={item.id}
                  icon={item.icon}
                />
              );
            })}
        </div>
      </section>

      {/* Trusted By*/}
      <section className="bg-[#F0F1F5] py-[80px] lg:py-[100px] px-4 lg:px-0 flex flex-col items-center">
        <h2 className="font-bold text-4xl text-center md:text-[40px]">
          {" "}
          Trusted by Leading Brands Worldwide
        </h2>
        <div className="flex gap-4 items-center justify-center flex-wrap mt-5 opacity-[0.48]">
          <IconDropbox />
          <IconFlexPort />
          <IconShopify />
          <IconSalesSoft />
          <IconAirbnb />
        </div>
      </section>
      {/* Read Our Blog */}
      <section className="py-[80px] md:py-[100px] flex flex-col items-center px-4 lg:px-0">
        <p className="text-body font-bold text-center text-[#767C8C]">
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Stay Ahead{" "}
          </span>
          in the Election Game!
        </p>
        <h1 className="text-5xl text-center font-bold">
          Read Our{" "}
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Blog{" "}
          </span>
        </h1>
        {blogList?.data.results && blogList.data.results.length > 0 ? (
          <div className="grid items-center w-full container grid-cols-[repeat(auto-fill,minmax(300px,1fr))] lg:grid-cols-[repeat(auto-fill,minmax(376px,1fr))] mt-6 gap-6">
            {blogList.data.results.map((item) => {
              return (
                <BlogCard
                  key={item.id}
                  slug={item.slug}
                  title={item.title}
                  img={item.image}
                />
              );
            })}
          </div>
        ) : (
          <div className="w-full flex items-center justify-center mt-8">
            <p>No Data Found</p>
          </div>
        )}
      </section>
      {/* Reaching Voters */}
      <section className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] px-6 md:px-0 py-[60px] md:py-[100px] flex flex-col items-center">
        <div className="bg-white flex flex-col items-center py-[44px] px-[57px] rounded-md">
          <h2 className="font-bold text-4xl text-center md:text-[40px]">
            {" "}
            Are You Reaching the Right Voters?
          </h2>
          <p className="text-[#474C59] text-base text-center">
            Let Campaign Nova help you connect, engage, and win with powerful
            campaign strategies.
          </p>
          <Button variant="gradient" className="mt-4">
            Book Now
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomepageTemplate;
