import Image from "next/image";
import { advantagesCardI } from "./interface";

const AdvantagesCard: React.FC<advantagesCardI> = ({ title, para, image }) => {
  return (
    <div className="relative bg-white">
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#9147DC] to-[#FF732C] rounded"></div>
      <div className="p-8 flex flex-col gap-6">
        <Image src={image} alt="advantage-logo" height={32} width={40} />
        <h5 className="font-semibold text-2xl">{title}</h5>
        <p className="font-normal text-md">{para}</p>
      </div>
    </div>
  );
};

export default AdvantagesCard;
