import Axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import applyCaseMiddleware, {
  ApplyCaseMiddlewareOptions,
} from "axios-case-converter";
import { BASE_API_ENDPOINT } from "@/utils/constant";
import { getCookie } from "cookies-next/client";

const options: ApplyCaseMiddlewareOptions = {
  caseMiddleware: {
    requestTransformer: (config: any) => config,
  },
};

const axios = applyCaseMiddleware(
  Axios.create({
    baseURL: BASE_API_ENDPOINT,
    headers: {
      "Content-Type": "application/json",
    },
  }),
  options,
);

const handleError = (error: AxiosError) => {
  if (error.response) {
    console.error("Response error:", error.response);
  } else if (error.request) {
    console.error("Request error:", error.request);
  } else {
    console.error("General error:", error.message);
  }
  throw error;
};

const responseData = <T extends AxiosResponse<any>>(response: T) =>
  response.data;

const getAuthToken = () => {
  if (window) {
    return getCookie("token");
  }
  return "";
};

// Add interceptors for token handling
axios.interceptors.request.use((config) => {
  const token = getAuthToken(); // Implement your token retrieval logic
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

class CoreAPIService {
  get = async <R>(
    url: string,
    params?: AnyObject,
    { ...config }: AxiosRequestConfig = {},
  ) =>
    axios
      .request<R>({
        method: "get",
        url,
        params,
        ...config,
      })
      .then<R>(responseData)
      .catch(handleError);

  post = async <R>(
    url: string,
    data: AnyObject = {},
    { ...config }: AxiosRequestConfig = {},
  ) =>
    axios
      .request<R>({
        method: "post",
        url,
        data,
        ...config,
      })
      .then<R>(responseData)
      .catch(handleError);

  put = async <R>(
    url: string,
    data: AnyObject,
    { ...config }: AxiosRequestConfig = {},
  ) =>
    axios
      .request<R>({
        method: "put",
        url,
        data,
        ...config,
      })
      .then<R>(responseData)
      .catch(handleError);

  patch = async <R>(
    url: string,
    data: AnyObject = {},
    { ...config }: AxiosRequestConfig = {},
  ) =>
    axios
      .request<R>({
        method: "patch",
        url,
        data,
        ...config,
      })
      .then<R>(responseData)
      .catch(handleError);

  delete = async <R>(
    url: string,
    data: AnyObject = {},
    { ...config }: AxiosRequestConfig = {},
  ) =>
    axios
      .request<R>({
        method: "delete",
        url,
        data,
        ...config,
      })
      .then<R>(responseData)
      .catch(handleError);
}

const coreApiService = new CoreAPIService();
export default coreApiService;
