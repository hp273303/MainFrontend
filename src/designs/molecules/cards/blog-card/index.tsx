import Image from "next/image";
import { Card, CardDescription, CardHeader } from "@/designs/atoms/card";
import { Button } from "@/designs/atoms/button";
import { IBlogType } from "./interface";
import { BASE_API_ENDPOINT } from "@/utils/constant";
import Link from "next/link";

const BlogCard: React.FC<IBlogType> = ({ img, title, slug }) => {
  const imgUrl = `${BASE_API_ENDPOINT}${img}`;
  return (
    <Card className="bg-white overflow-hidden p-0">
      <CardHeader className="relative aspect-[376/332]  overflow-hidden w-full p-0">
        <Image
          src={imgUrl}
          alt="blog-image"
          fill
          className="object-cover"
          loading="lazy"
        />
      </CardHeader>

      <CardDescription className="p-0 px-5 py-5">
        <p className="text-2xl text-black font-medium">{title}</p>
        <Link href={`/blog-details/${slug}`}>
          <Button className="bg-gradient-to-r from-[#9147DC] mt-3 md:mt-6 to-[#FF732C] text-white border font-medium text-[#222222] h-[48px] p-[1px] rounded-lg cursor-pointer">
            <div className="flex gap-2 px-7 py-2 items-center bg-white w-full h-full rounded-lg">
              <p className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
                Read More
              </p>
            </div>
          </Button>
        </Link>
      </CardDescription>
    </Card>
  );
};

export default BlogCard;
