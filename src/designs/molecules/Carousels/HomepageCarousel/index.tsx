import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
} from "@/designs/atoms/carousel";

import MacBookImage from "@/assets/images/MacBook.png";

const HomepageCarousel = () => {
  return (
    <Carousel className="w-full max-w-lg lg:max-w-[650px]">
      <CarouselContent>
        {Array.from({ length: 3 }, (_, index) => {
          return (
            <CarouselItem key={index}>
              <Image
                src={MacBookImage}
                height={424}
                width={653}
                alt="election campaign"
                className="w-full h-auto lg:h-[424px] object-cover"
              />
            </CarouselItem>
          );
        })}
      </CarouselContent>

      <CarouselDots className="absolute bottom-[-30px] left-1/2 -translate-x-1/2" />
    </Carousel>
  );
};

export default HomepageCarousel;
