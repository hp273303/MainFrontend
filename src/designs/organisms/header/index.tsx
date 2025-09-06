"use client";
import React from "react";
import CampaignNovaLogo from "@/icons/campaign-nova-logo";
import { Button } from "@/designs/atoms/button";
import MenuList from "@/designs/molecules/menu-list";
import { useRouter } from "next/navigation";

const Header: React.FC = () => {
  const router = useRouter();
  const handleNavigate = () => {
    window.open(
      "https://main.campaignnova.com",
      "_blank",
      "noopener,noreferrer",
    );
  };
  const rightSideButtonsGroup = (
    <>
      <Button variant={"ghost"} onClick={handleNavigate}>
        Log In
      </Button>
      <Button variant={"gradient"} onClick={handleNavigate}>
        Sign Up
      </Button>
    </>
  );

  return (
    <div className="flex py-5 items-center justify-between px-4 sm:px-6 lg:px-8 w-full z-[49] bg-white fixed top-0 left-0 right-0">
      <div
        className="logo lg:h-[74px] h-[54px] w-auto cursor-pointer"
        onClick={() => router.push("/")}
      >
        <CampaignNovaLogo className="size-full" />
      </div>
      <div className="flex-1 lg:block hidden">
        <MenuList />
      </div>
      <div className="right-option gap-4 lg:block hidden">
        {rightSideButtonsGroup}
      </div>

      <div className="block lg:hidden">
        <MenuList item={rightSideButtonsGroup} />
      </div>
    </div>
  );
};

export default Header;
