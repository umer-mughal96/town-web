import Http from "./api";

export const getLandByRegisNo = (value) => {
  return Http.get(`/land/search/${value}`);
};

