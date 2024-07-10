import Http from "./api";

export const createNdc = (data) => {
  return Http.post(`/ndc/apply`, data);
};

export const getAllNdcs = (params) => {
  return Http.get(`/ndc/all?${params}`);
};

export const getNdcById = (id) => {
  return Http.get(`/ndc/${id}`);
};

export const updateNdc = (id, data) => {
  return Http.patch(`/ndc/${id}`, data);
};
