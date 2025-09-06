import React from "react";

const MapIcon: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      width="14"
      height="16"
      viewBox="0 0 14 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M7.00033 14.6663C7.66699 11.333 12.3337 10.9452 12.3337 6.66634C12.3337 3.72082 9.94584 1.33301 7.00033 1.33301C4.05481 1.33301 1.66699 3.72082 1.66699 6.66634C1.66699 10.9452 6.33366 11.333 7.00033 14.6663Z"
        stroke="url(#paint0_linear_34055_7)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.00033 8.66634C8.10489 8.66634 9.00033 7.77091 9.00033 6.66634C9.00033 5.56177 8.10489 4.66634 7.00033 4.66634C5.89576 4.66634 5.00033 5.56177 5.00033 6.66634C5.00033 7.77091 5.89576 8.66634 7.00033 8.66634Z"
        stroke="url(#paint1_linear_34055_7)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient
          id="paint0_linear_34055_7"
          x1="0.0770553"
          y1="10.9997"
          x2="12.3759"
          y2="10.9119"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#9147DC" />
          <stop offset="1" stopColor="#FF732C" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_34055_7"
          x1="0.0770553"
          y1="10.9997"
          x2="12.3759"
          y2="10.9119"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#9147DC" />
          <stop offset="1" stopColor="#FF732C" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default MapIcon;
