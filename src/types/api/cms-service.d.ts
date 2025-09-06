interface BlogResponse {
  success: boolean;
  message: string;
  data: BlogResponseData;
}

interface BlogResponseData {
  count: number;
  next: string | null;
  previous: string | null;
  results: Blog[];
}

interface Blog {
  id: number;
  user: string;
  title: string;
  slug: string;
  content: string;
  category: Category;
  tags: string | null;
  image: string | null;
  createdAt: string; // ISO 8601 format
  status: "draft" | "published" | string; // adjust as needed
  metaKeywords: string;
  metaDescription: string;
  commentsCount: number;
}

interface SingleBlogResponse {
  success: boolean;
  message: string;
  data: Blog;
}

interface Blog {
  id: number;
  user: string;
  title: string;
  slug: string;
  content: string;
  category: Category;
  tags: string | null;
  image: string | null;
  createdAt: string; // ISO 8601 format
  status: "draft" | "published" | string; // adjust as needed
  metaKeywords: string;
  metaDescription: string;
  commentsCount: number;
}

interface Category {
  id: number;
  name: string;
  image: string | null;
  createdAt: string;
}

interface RecentBlog {
  id: number;
  title: string;
  category: string;
  status: "draft" | "published" | string;
  slug: string;
  createdAt: string;
}

interface RecentBlogApiResponse {
  success: boolean;
  message: string;
  data: RecentBlog[];
}

interface getCommentResponse {
  success: boolean;
  message: string;
  data: getComment[];
}

interface getComment {
  id: number;
  user: string;
  blog: number;
  text: string;
  createdAt: string;
}

interface createCommentResponse {
  success: boolean;
  message: string;
  data: createComment[];
}

interface createComment {
  text: string[];
}

interface CategoryListResponse {
  success: boolean;
  message: string;
  data: CategoryData;
}

interface CategoryData {
  count: number;
  next: null;
  previos: null;
  results: CategoryList[];
}

interface CategoryList {
  id: number;
  name: string;
  image: null;
  createdAt: string;
}
