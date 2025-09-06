import React from "react";

const GlobeIcon: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M1.33301 7.99967H14.6663M1.33301 7.99967C1.33301 11.6816 4.31778 14.6663 7.99967 14.6663M1.33301 7.99967C1.33301 4.31778 4.31778 1.33301 7.99967 1.33301M14.6663 7.99967C14.6663 11.6816 11.6816 14.6663 7.99967 14.6663M14.6663 7.99967C14.6663 4.31778 11.6816 1.33301 7.99967 1.33301M7.99967 1.33301C9.66719 3.15858 10.6148 5.5277 10.6663 7.99967C10.6148 10.4717 9.66719 12.8408 7.99967 14.6663M7.99967 1.33301C6.33215 3.15858 5.38451 5.5277 5.33301 7.99967C5.38451 10.4717 6.33215 12.8408 7.99967 14.6663"
        stroke="url(#paint0_linear_34055_713)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient
          id="paint0_linear_34055_713"
          x1="-0.654414"
          y1="10.9997"
          x2="14.7187"
          y2="10.8625"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#9147DC" />
          <stop offset="1" stopColor="#FF732C" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default GlobeIcon;
