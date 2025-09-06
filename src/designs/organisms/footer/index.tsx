import { Button } from "@/designs/atoms/button";
import CampaignNovaLogo from "@/icons/campaign-nova-logo";
import FacebookIcon from "@/icons/facebook-icon";
import GlobeIcon from "@/icons/globe-icon";
import InstagramIcon from "@/icons/instagram-icon";
import LinkedInIcon from "@/icons/linkedin-icon";
import MapIcon from "@/icons/map-icon";
import PhoneIcon from "@/icons/phone-icon";
import PinterestIcon from "@/icons/pintrest-icon";
import YoutubeIcon from "@/icons/youtube-icon";
import { menuItems } from "@/lib/utils";
import { XIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

const Footer: React.FC = () => {
  return (
    <div className="bg-black pt-[100px] text-white lg:px-0 px-4">
      <div className="upper grid grid-cols-5 gap-14 container mx-auto">
        <div className="xl:col-span-1 md:col-span-2 col-span-5 space-y-9">
          <div className="logo">
            <CampaignNovaLogo className="w-auto h-[100px]" />
          </div>
          <p className="text-[16px] font-medium">
            Transform your election campaigns with our cutting-edge software
            solutions and strategic marketing expertise.
          </p>

          <div className="flex gap-5">
            <Button className="size-8" variant={"gradient"}>
              <FacebookIcon />
            </Button>
            <Button className="size-8" variant={"gradient"}>
              <LinkedInIcon />
            </Button>
            <Button className="size-8" variant={"gradient"}>
              <XIcon />
            </Button>
            <Button className="size-8" variant={"gradient"}>
              <YoutubeIcon />
            </Button>
            <Button className="size-8" variant={"gradient"}>
              <InstagramIcon />
            </Button>
            <Button className="size-8" variant={"gradient"}>
              <PinterestIcon />
            </Button>
          </div>

          <p className="text-[16px] font-bold mt-[54px]">Contact Us</p>

          <div className="flex flex-col gap-2">
            <p className="text-[14px] text-[#C8CCD9] flex gap-2 items-center">
              <GlobeIcon /> www.campaignnova.com
            </p>
            <p className="text-[14px] text-[#C8CCD9] flex gap-2 items-center">
              <PhoneIcon /> (+91) 9220156222
            </p>
            <p className="text-[14px] text-[#C8CCD9] flex gap-2 items-center">
              <MapIcon /> Noida, India.
            </p>
          </div>
        </div>

        <div className="xl:col-span-4 col-span-5 grid grid-cols-4 gap-8">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="lg:col-span-1 xs:col-span-2 col-span-4 space-y-3"
            >
              <p className="text-[16px] font-bold">
                {menuItems[index + 1].text}
              </p>
              {menuItems[index + 1].items?.map((item) => {
                return (
                  <p
                    className="hover:text-transparent text-[#C8CCD9] cursor-pointer bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-[14px] font-medium"
                    key={item?.text}
                  >
                    {item?.text}
                  </p>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="lower container mx-auto">
        <div className="line-gradient w-full h-[2px] mt-20"></div>

        <div className="flex justify-between py-8 lg:flex-row flex-col items-center gap-3">
          <p>©2025CampaignNova. All rights reserved</p>
          <div className="flex gap-3 xs:flex-row flex-col items-center">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Refund Policy</Link>
            <Link href="#">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
