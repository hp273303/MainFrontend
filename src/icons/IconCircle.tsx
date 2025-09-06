const IconCircle = ({
  className,
  width = "25",
  height = "25",
}: {
  className?: string;
  width?: string;
  height?: string;
}) => {
  return (
    <svg
      className={className}
      fill="none"
      height={height}
      viewBox="0 0 25 25"
      width={width}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_444_9427)">
        <path
          d="M12.5 24.5C5.888 24.5 0.5 19.112 0.5 12.5C0.5 10.256 1.124 8.072 2.3 6.176C2.648 5.612 3.392 5.444 3.956 5.792C4.52 6.14 4.688 6.884 4.34 7.448C3.404 8.96 2.9 10.712 2.9 12.5C2.9 17.792 7.208 22.1 12.5 22.1C17.792 22.1 22.1 17.792 22.1 12.5C22.1 7.208 17.792 2.9 12.5 2.9C11.84 2.9 11.3 2.36 11.3 1.7C11.3 1.04 11.84 0.5 12.5 0.5C19.112 0.5 24.5 5.888 24.5 12.5C24.5 19.112 19.112 24.5 12.5 24.5Z"
          fill="url(#paint0_linear)"
        />
      </g>
      <defs>
        <linearGradient
          id="paint0_linear"
          x1="12.5"
          x2="12.5"
          y1="4.5"
          y2="20"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#9147DC" />
          <stop offset="1" stopColor="#FF732C" />
        </linearGradient>
        <clipPath id="clip0_444_9427">
          <rect width="25" height="25" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default IconCircle;
