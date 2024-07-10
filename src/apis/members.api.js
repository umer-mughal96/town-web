import Http from "./api";

export const createMembers = (data) => {
  return Http.post(`/members`, data);
};

export const updateMembers = (data) => {
  return Http.patch(`/members`, data);
};
