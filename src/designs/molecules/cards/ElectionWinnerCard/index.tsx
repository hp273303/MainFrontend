import Image from "next/image";
import { Card, CardDescription, CardHeader } from "@/designs/atoms/card";
import { IElectioncard } from "./interface";

const ElectionWinnerCard: React.FC<IElectioncard> = ({ img, title }) => {
  return (
    <Card className="relative bg-white overflow-hidden p-0">
      <CardHeader className="overflow-hidden w-full p-0">
        <Image
          src={img}
          alt="blog-image"
          height={460}
          width={411}
          className="w-full h-auto object-cover"
        />
      </CardHeader>

      <CardDescription className="bg-gradient-to-r from-[#9147DC] w-full to-[#FF732C] flex justify-center absolute bottom-0 py-3 md:py-5">
        <p className="text-2xl text-white font-bold">{title}</p>
      </CardDescription>
    </Card>
  );
};

export default ElectionWinnerCard;
