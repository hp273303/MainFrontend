import { Card, CardContent, CardTitle } from "@/designs/atoms/card";
import { IndustryType } from "./interface";
import { cn } from "@/lib/utils";
import Image from "next/image";

const IndustryCard: React.FC<IndustryType> = ({
  title,
  icon: Icon,
  className,
  content,
  isSideBorder = false,
}) => {
  return (
    <Card
      className={cn(
        "bg-white overflow-hidden p-0 w-[266px] relative",
        className,
        {
          "rounded-none shadow-none border-0 p-8": isSideBorder,
        },
      )}
    >
      {isSideBorder && (
        <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-r from-[#9147DC] to-[#FF732C]" />
      )}
      <CardContent className="p-0 px-5 py-5">
        {typeof Icon === "function" ? (
          <Icon />
        ) : (
          <Image src={Icon} alt={title} width={50} height={50} />
        )}
        <CardTitle className="text-black font-semibold text-2xl mt-3">
          {title}
        </CardTitle>
        <p className="text-body text-[#474C59] font-medium mt-3">
          {content ||
            "We uses AI to optimize campaigns and boost voter engagement!"}{" "}
        </p>
        {!isSideBorder && (
          <p className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent text-body font-medium mt-4">
            Learn More
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default IndustryCard;
