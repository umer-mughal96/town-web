import axios, { AxiosRequestConfig, Method } from "axios";

import { ACCESS_TOKEN_KEY, API_SERVER } from "../constants/config";
import { StorageHelper } from "../helpers/storage";

const http = axios.create({ baseURL: `${API_SERVER}/api/v1` });

const request = (method, url, options) => {
  const accessToken = StorageHelper.getItem(ACCESS_TOKEN_KEY);

  return http
    .request({
      ...options,
      method,
      url,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${accessToken}`,
      },
    })
    .then(httpResponseHandler)
    .catch(httpErrorHandler);
};

const httpResponseHandler = (response) => {
  return response.data;
};

const httpErrorHandler = (err) => {
  const response = err?.response;
  if (response?.status === 401) {
    // eslint-disable-next-line no-throw-literal
    throw {
      msg: "Unauthorized",
    };
  }
  if (response?.status === 404) {
    // eslint-disable-next-line no-throw-literal
    throw {
      msg: "User Not Found",
    };
  }

  const data = response?.data;
  // eslint-disable-next-line no-throw-literal
  throw {
    msg: data?.msg || "Network Error!",
  };
};

const Http = {
  // @ts-ignore
  get(url, params = {}, headers = {}) {
    return request("GET", url, { params, headers });
  },
  // @ts-ignore
  post(url, body = {}, headers = {}) {
    return request("POST", url, { data: body, headers });
  },
  // @ts-ignore
  put(url, body = {}, headers = {}) {
    return request("PUT", url, { data: body, headers });
  },
  // @ts-ignore
  patch(url, body = {}, headers = {}) {
    return request("PATCH", url, { data: body, headers });
  },
  // @ts-ignore
  delete(url, body = {}, headers = {}) {
    return request("DELETE", url, { data: body, headers });
  },
};

export default Http;
