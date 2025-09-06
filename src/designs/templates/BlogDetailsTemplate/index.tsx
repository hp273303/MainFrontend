"use client";
import Image from "next/image";
import moment from "moment";

import BlogBanner from "@/assets/images/blog-banner.jpeg";
import Banner from "@/designs/organisms/banner";
import SetUpCallSection from "@/designs/organisms/set-up-call-section";
import {
  useCreateComment,
  useGetBySlug,
  useGetComment,
} from "@/hooks/api/useCmsService";
import IconUser from "@/icons/IconUser";
import { Button } from "@/designs/atoms/button";
import { Card, CardContent } from "@/designs/atoms/card";
import { toast } from "react-toastify";
import { AxiosError } from "axios";
import { useMemo, useState } from "react";
import Spinner from "@/designs/atoms/Spinner";

interface IBlogDetails {
  slug: string;
}

const BlogDetailsTemplate: React.FC<IBlogDetails> = ({ slug }) => {
  const [commentText, setCommentText] = useState<string>("");
  const { data: blogDetailsData, isPending: isPendingBlogData } =
    useGetBySlug(slug);
  // const { data: recentPostData } = useGetRecentPost(1);
  const { mutate: createCommentMutation } = useCreateComment();
  const { data: commentsData } = useGetComment(slug);
  console.log("data", commentsData);
  const isValidate = useMemo(() => {
    if (commentText.trim()) {
      return commentText ? true : false;
    }

    return false;
  }, [commentText]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const payloadData = {
      id: slug,
      data: {
        text: commentText,
      },
    };

    createCommentMutation(payloadData, {
      onSuccess: (res) => {
        toast.success(res?.message);
        setCommentText("");
      },
      onError: (err: Error) => {
        if (err instanceof AxiosError) {
          console.log("er", err);
          toast.error(err?.response?.data?.message);
        }
        setCommentText("");
      },
    });
  }

  return (
    <div className="mt-12">
      <Banner image={BlogBanner.src} content="Blog" />
      {isPendingBlogData ? (
        <div className="w-full my-16 flex items-center justify-center">
          <Spinner className="w-14 h-14" />
        </div>
      ) : (
        <>
          <section className="container mx-auto flex flex-col items-start x-4 px-4 lg:px-0 pt-[60px] pb-[50px] md:pb-[100px] md:pt-[100px]">
            <aside className="block lg:hidden mb-12 w-full">
              <Card>
                <CardContent className="flex flex-col">
                  <p className="font-bold text-2xl mb-[40px]">Recent Posts</p>
                  <div className="flex flex-col items-start">
                    <p className="text-xs p-[10px] font-medium text-start flex items-center justify-center text-[#20C375] bg-[#E4FEEF] rounded-lg mb-[28px]">
                      Election Campaign
                    </p>

                    <h3 className="text-lg text-[#00000]">
                      Winning Strategies: How Political Consultants Shape Indian
                      Elections
                    </h3>

                    <p className="bg-gradient-to-r from-[#9147DC] mt-6 to-[#FF732C] bg-clip-text text-transparent">
                      13 march 2025
                    </p>
                  </div>
                </CardContent>
              </Card>
            </aside>
            <p className="text-xs p-[10px] font-medium text-start flex items-center justify-center text-[#20C375] bg-[#E4FEEF] rounded-lg mb-[28px]">
              {blogDetailsData?.data?.category?.name}
            </p>

            <h1 className="text-3xl md:text-4xl lg:text-5xl max-w-[761px] font-bold text-start">
              {/* Winning Strategies: How Political Consultants Shape Indian Elections */}
              {blogDetailsData?.data?.title}
            </h1>

            <div className="flex items-center justify-center gap-3 my-[34px]">
              <IconUser />
              <h4 className="text-lg">{blogDetailsData?.data?.user}</h4>
            </div>
            <div className="flex gap-3 text-[#A8AEBF] text-sm mb-[40px]">
              <p>7 mins read</p>
              <p>
                {moment(blogDetailsData?.data?.createdAt).format(
                  "DD MMMM YYYY",
                )}
              </p>
            </div>

            <div className="flex justify-center gap-[60px]">
              {/* Blog main content */}
              <div className="max-w-[734px]">
                {blogDetailsData?.data?.image && (
                  <div className="max-w-[734px] overflow-hidden">
                    <Image
                      src={blogDetailsData?.data?.image}
                      alt="blog-image"
                      height={481}
                      width={734}
                      className="object-cover w-full h-auto md:h-[481px] md:w-[734px] rounded-lg"
                      loading="lazy"
                    />
                  </div>
                )}
                {/* content */}
                <div className="mt-[34px]">
                  <p className="text-md md:text-lg text-[#333743]">
                    {blogDetailsData?.data?.content}
                  </p>
                </div>
                {/* comment box */}
                <div className="flex flex-col gap-3 mt-12 md:mt-[80px]">
                  <p className="text-lg text-[#222222] font-bold">Comment</p>
                  <form onSubmit={handleSubmit}>
                    <textarea
                      placeholder="Write comment"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      rows={5}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <div className="flex justify-end">
                      <Button
                        disabled={!isValidate}
                        type="submit"
                        variant="gradient"
                        className="cursor-pointer"
                      >
                        Submit
                      </Button>
                    </div>
                  </form>
                </div>

                {/* Comment List */}
                <div className="mt-10 space-y-6">
                  {commentsData?.data?.length === 0 ? (
                    <p className="text-gray-500 text-sm">
                      No comments yet. Be the first to comment!
                    </p>
                  ) : (
                    commentsData?.data?.map((comment) => (
                      <div
                        key={comment.id}
                        className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg shadow-sm"
                      >
                        {/* Avatar or Initials */}
                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-semibold">
                          {comment.user?.[0]?.toUpperCase() || "U"}
                        </div>

                        {/* Comment content */}
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <p className="text-sm font-medium text-gray-900">
                              {comment.user || "Anonymous"}
                            </p>
                          </div>
                          <p className="text-sm text-gray-700 whitespace-pre-line">
                            {comment.text}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
              {/* Aside */}

              <aside className="hidden lg:block max-w-[487px]">
                <Card className="py-6">
                  <CardContent className="flex flex-col gap">
                    <p className="font-bold text-2xl mb-[40px]">Recent Posts</p>
                    <div className="flex flex-col items-start">
                      <p className="text-xs p-[10px] font-medium text-start flex items-center justify-center text-[#20C375] bg-[#E4FEEF] rounded-lg mb-[28px]">
                        Election Campaign
                      </p>

                      <h3 className="text-lg text-[#00000]">
                        Winning Strategies: How Political Consultants Shape
                        Indian Elections
                      </h3>

                      <p className="bg-gradient-to-r from-[#9147DC] mt-6 to-[#FF732C] bg-clip-text text-transparent">
                        13 march 2025
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </aside>
            </div>
          </section>

          <SetUpCallSection />
        </>
      )}
    </div>
  );
};

export default BlogDetailsTemplate;
