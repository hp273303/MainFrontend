import Image from "next/image";
import { Button } from "@/designs/atoms/button";
import IconGradientCall from "@/icons/IconGradientCall";
import ScheduleCallImage from "@/assets/images/ScheduleCall.png";

const ScheduleCall = () => {
  return (
    <section className="bg-[#F4F6FC] overflow-hidden flex flex-col gap-5 md:flex-row items-center justify-center md:gap-[80px] pt-12 pb-0 px-5">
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
  );
};

export default ScheduleCall;
