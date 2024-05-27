import Http from "./api";

export const getLandByRegisNo = (value) => {
  return Http.get(`/land/search/${value}`);
};

export const getLandById = (id) => {
  return Http.get(`/land/${id}`);
};
