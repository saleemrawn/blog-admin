import api from "../../../adapters/api.js";

const basepath = "/users";

const getUsers = async () => {
  const res = await api.get(basepath);
  return res.data;
};

const getUserById = async (userId) => {
  const res = await api.get(`${basepath}/${userId}`);
  return res.data;
};

const updateUser = async ({ userId, firstName, lastName, role }) => {
  const res = await api.patch(`${basepath}/${userId}`, {
    operation: "update",
    userId,
    firstName,
    lastName,
    role,
  });
  return res.data;
};

const deleteUser = async (userId) => {
  const res = await api.delete(`${basepath}/${userId}`);
  return res.data;
};

const undeleteUser = async (userId) => {
  const res = await api.patch(`${basepath}/${userId}`, {
    operation: "undelete",
  });
  return res.data;
};

export { getUsers, getUserById, updateUser, deleteUser, undeleteUser };
