import Http from "./api";

export const signIn = (data) => {
  return Http.post("/auth/login", data);
};

export const me = () => {
  return Http.get("/auth/me");
};
