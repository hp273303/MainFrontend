import coreApiService from "./core-api-service";

class CMSApiService {
  getAllBlogs(page: number = 1, search: string, type: string) {
    const obj = {
      page,
      search,
      type,
    };
    return coreApiService.get<BlogResponse>(`/blog/blogs/`, obj);
  }

  getBySlug(slug: string) {
    return coreApiService.get<SingleBlogResponse>(`/blog/blogs/${slug}`);
  }

  recentPosts(page: number = 1) {
    return coreApiService.get<RecentBlogApiResponse>(
      `/blog/dashboard/recent-posts/?page=${page}`,
    );
  }

  createComment(slug: string, payload: { text: string }) {
    return coreApiService.post<createCommentResponse>(
      `blog/blogs/${slug}/comments/`,
      payload,
    );
  }

  getComment(slug: string) {
    return coreApiService.get<getCommentResponse>(
      `blog/blogs/${slug}/comments/`,
    );
  }

  getCategoryList() {
    return coreApiService.get<CategoryListResponse>(`blog/categories/`);
  }
}

const cmsApiService = new CMSApiService();
export default cmsApiService;
