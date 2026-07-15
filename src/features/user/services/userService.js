import api from "../../../adapters/api.js";

const basepath = "/users";

const getUsers = async () => {
  const res = await api.get(basepath);
  return res.data;
};

export { getUsers };
