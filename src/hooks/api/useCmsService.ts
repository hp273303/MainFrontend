import cmsApiService from "@/api-service/cms-api-service";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useGetAllBlogs = (
  page: number = 1,
  search: string,
  type: string,
) => {
  return useQuery({
    queryKey: ["all-post", page, search, type],
    queryFn: () => cmsApiService.getAllBlogs(page, search, type),
  });
};

export const useGetBySlug = (slug: string) => {
  return useQuery({
    queryKey: ["blog-by-slug", slug],
    queryFn: () => cmsApiService.getBySlug(slug),
    enabled: !!slug,
  });
};

export const useGetRecentPost = (page: number) => {
  return useQuery({
    queryKey: ["recent-post", page],
    queryFn: () => cmsApiService.recentPosts(page),
  });
};

export const useGetComment = (slug: string) => {
  return useQuery({
    queryKey: ["comment", slug],
    queryFn: () => cmsApiService.getComment(slug),
  });
};

export const useCreateComment = () => {
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { text: string } }) =>
      cmsApiService.createComment(id, data),
  });
};

export const useGetCategory = () => {
  return useQuery({
    queryKey: ["category"],
    queryFn: () => cmsApiService.getCategoryList(),
  });
};
