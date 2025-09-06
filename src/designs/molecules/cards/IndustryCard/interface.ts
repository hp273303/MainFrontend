import { StaticImageData } from "next/image";

export interface IndustryType {
  title: string;
  content?: string;
  icon: React.FC | StaticImageData;
  className?: string;
  isSideBorder?: boolean;
}
