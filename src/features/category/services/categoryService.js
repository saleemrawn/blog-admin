import api from "../../../adapters/api";

const basePath = "/categories";

const getCategories = async () => {
  const res = await api.get(basePath);
  return res.data;
};

const getCategoryById = async (categoryId) => {
  const res = await api.get(`${basePath}/${categoryId}`);
  return res.data;
};

const createCategory = async (name) => {
  const res = await api.post(basePath, { name });
  return res.data;
};

const updateCategory = async ({ categoryId, name }) => {
  const res = await api.patch(`${basePath}/${categoryId}`, {
    operation: "update",
    name,
  });
  return res.data;
};

const deleteCategory = async (categoryId) => {
  const res = await api.delete(`${basePath}/${categoryId}`);
  return res.data;
};

const undeleteCategory = async (categoryId) => {
  const res = await api.patch(`${basePath}/${categoryId}`, {
    operation: "undelete",
  });
  return res.data;
};

export {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  undeleteCategory,
};
