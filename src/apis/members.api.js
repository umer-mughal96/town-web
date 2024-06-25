import Http from "./api";

export const createMembers = (data) => {
  return Http.post(`/members`, data);
};
