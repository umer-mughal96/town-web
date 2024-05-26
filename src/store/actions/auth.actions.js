import * as types from "../actionTypes";

export const setAccount = (value) => {
  return {
    type: types.SET_ACCOUNT,
    payload: value,
  };
};
