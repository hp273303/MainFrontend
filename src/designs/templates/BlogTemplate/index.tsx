"use client";

import React, { useState } from "react";
import BlogBanner from "@/assets/images/blog-banner.jpeg";
import Banner from "@/designs/organisms/banner";
import { Input } from "@/designs/atoms/input";
import IconSearch from "@/icons/IconSearch";
import { cn } from "@/lib/utils";
import BlogCard from "@/designs/molecules/cards/blog-card";
import SetUpCallSection from "@/designs/organisms/set-up-call-section";
import { useGetAllBlogs, useGetCategory } from "@/hooks/api/useCmsService";
import { PaginationBlock } from "@/designs/molecules/PaginationBlock";
import { Skeleton } from "@/designs/atoms/skeleton";

const BlogTemplate = () => {
  const { data: categoryList, isPending: isPendingCategoryData } =
    useGetCategory();
  const [activeTab, setActiveTab] = useState<string>("Tech");

  const [page, setPage] = useState<number>(1);
  const [search, setSearch] = useState<string>("");
  const { data: blogList, isPending: isPendingBlogData } = useGetAllBlogs(
    page,
    search,
    activeTab,
  );

  console.log(categoryList?.data?.results);

  return (
    <div className="mt-12">
      <Banner image={BlogBanner.src} content="Blog" />

      <section className="mx-auto px-4 lg:px-0 flex flex-col items-center pt-[60px] pb-[50px] md:pb-[100px] md:pt-[134px]">
        <div className="flex justify-center items-center flex-col gap-6">
          <p className="text-base">
            <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
              Stay Ahead
            </span>{" "}
            in the Election Game!
          </p>
          <h2 className="text-4xl md:text-5xl text-center md:text-start font-bold">
            Our All{" "}
            <span className="bg-gradient-to-r from-[#9147DC] to-[#FF732C] bg-clip-text text-transparent">
              Blogs
            </span>
          </h2>
        </div>

        <div className="filters mt-10">
          <div className="search rounded-[12px] overflow-hidden bg-gradient-to-r from-[#9147DC] p-[2px] to-[#FF732C] flex justify-center items-center h-[60px] lg:w-[820px] w-full">
            <div className="bg-white rounded-[inherit] flex overflow-hidden size-full items-center px-4">
              <Input
                type="text"
                placeholder="Search"
                className="flex-1 h-full ring-0 hover:ring-0 focus:ring-0 focus-visible:ring-0 focus:outline-0 focus-visible:outline-none focus-visible:border-0 bg-transparent focus-visible:bg-transparent rounded-s-[12px] md:text-[18px] px-0 border-0"
                onChange={(e) => setSearch(e.target.value)}
                value={search}
              />
              <div className="icon">
                <IconSearch />
              </div>
            </div>
          </div>

          <div className="filter-tabs flex gap-6 items-center justify-center mb-6 mt-9">
            {isPendingCategoryData
              ? Array.from({ length: 5 }, (_, index) => (
                  <Skeleton
                    key={index}
                    className="w-16 rounded h-9 bg-neutral-300"
                  />
                ))
              : categoryList &&
                categoryList?.data?.results?.length > 0 &&
                categoryList?.data?.results.map((item) => (
                  <div
                    key={item.id}
                    className={cn(
                      "tab overflow-hidden flex justify-center items-center cursor-pointer",
                      {
                        "bg-gradient-to-r from-[#9147DC] to-[#FF732C] text-white rounded-lg px-3 py-1":
                          activeTab == item.name,
                      },
                    )}
                  >
                    <p
                      className="text-[18px]"
                      onClick={() => setActiveTab(item.name)}
                    >
                      {/* {item.name} {index != 0 ? `(${item.postCount})` : ""} */}
                      {item.name}
                    </p>
                  </div>
                ))}
          </div>
        </div>

        {blogList &&
        blogList?.data?.results &&
        blogList?.data?.results.length > 0 ? (
          <div className="grid items-center w-full container grid-cols-[repeat(auto-fill,minmax(300px,1fr))] lg:grid-cols-[repeat(auto-fill,minmax(376px,1fr))] mt-6 gap-6">
            {blogList?.data.results.map((item) => {
              return (
                <BlogCard
                  key={item.id}
                  slug={item.slug}
                  title={item.title}
                  img={item.image}
                />
              );
            })}
          </div>
        ) : (
          <div className="flex items-center w-full justify-center container mt-8">
            <p className="font-bold text-2xl">No Data Found</p>
          </div>
        )}
      </section>
      {!isPendingBlogData && (
        <div className="my-6">
          <PaginationBlock
            totalPages={1}
            initialPage={1}
            onPageChange={(page) => setPage(page)}
          />
        </div>
      )}
      <SetUpCallSection />
    </div>
  );
};

export default BlogTemplate;
