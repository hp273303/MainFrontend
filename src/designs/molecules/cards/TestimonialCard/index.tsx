import Image from "next/image";
import React from "react";
import user1 from "@/assets/images/user1.jpeg";
import star from "@/assets/images/star.png";
const TestimonialCard = () => {
  return (
    <div className="bg-white p-6 flex-1 rounded-[12px]">
      <Image
        src={user1}
        alt="user"
        className="rounded-[8px]"
        height={200}
        width={200}
      />
      <div className="start_list flex gap-[6px] mt-[18px]">
        <Image src={star} alt="user" height={20} width={20} />
        <Image src={star} alt="user" height={20} width={20} />
        <Image src={star} alt="user" height={20} width={20} />
        <Image src={star} alt="user" height={20} width={20} />
        <Image src={star} alt="user" height={20} width={20} />
      </div>

      <p className="text-[18px] text-[#133240] my-[24px]">
        Campaign Nova transformed our election campaign! Their strategic
        approach and seamless execution helped us connect with the right
        audience and maximize our outreach. Highly recommended!
      </p>

      <p className="text-2xl font-semibold bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
        Nina Gupta
      </p>

      <p className="text-[14px] font-medium text-[]">Political Consultant</p>
    </div>
  );
};

export default TestimonialCard;
