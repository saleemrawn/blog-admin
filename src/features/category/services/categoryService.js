import api from "../../../adapters/api";

const basePath = "/categories";

const getCategories = async () => {
  const res = await api.get(basePath);
  return res.data;
};

export { getCategories };
