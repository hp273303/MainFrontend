import BlogDetailsTemplate from "@/designs/templates/BlogDetailsTemplate";

interface BlogDetailsProps {
  params: Promise<{
    slug: string;
  }>;
}

const BlogDetails: React.FC<BlogDetailsProps> = async ({ params }) => {
  const { slug } = await params;
  return <BlogDetailsTemplate slug={slug} />;
};

export default BlogDetails;
