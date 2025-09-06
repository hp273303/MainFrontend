import Image from "next/image";
import React from "react";

import { Button } from "@/designs/atoms/button";
import setUpCallImage from "@/assets/images/ScheduleCall.png";

const SetUpCallSection = () => {
  return (
    <section className="bg-[#F4F6FC] bg-gradient-to-r from-[#F4F6FC] to-[#FCDDEC] gap-10 lg:h-[565px] pt-[100px] lg:pt-0 relative flex lg:flex-row-reverse flex-col-reverse px-10">
      <Image
        src={setUpCallImage}
        alt="set up a call"
        height={565}
        width={1000}
        className="object-contain object-[90%]"
      />
      <div className="flex flex-col gap-[40px] lg:w-[558px] w-full justify-center items-center lg:items-start text-center lg:text-start">
        <p className="text-3xl font-bold">
          Find Out How Campaign Nova Can Work For You.
          <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
            Set Up A Call
          </span>
        </p>
        <p className="text-[18px] text-[#474C59]">
          Let Campaign Nova help you connect, engage, and win with powerful
          campaign strategies.
        </p>

        <div className="flex gap-5 items-center xs:flex-row flex-col">
          <div className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] text-white border font-medium text-[#222222] h-[48px] p-[1px] rounded-lg cursor-pointer">
            <div className="flex gap-2 px-5 py-2 items-center bg-white w-full h-full rounded-lg">
              <p className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                911234512345
              </p>
            </div>
          </div>

          <p className="text-[#474C59]">OR</p>

          <Button variant={"gradient"} className="p-0 py-6 px-6">
            Schedule A Call
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SetUpCallSection;
