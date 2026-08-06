import api from "../../../adapters/api";

const getAllComments = async () => {
  const res = await api.get("/comments");
  return res.data;
};

const getCommentsCount = async (postId) => {
  const res = await api.get(`/posts/${postId}/comments/count`);
  return res.data;
};

const deleteComment = async ({ postId, commentId }) => {
  const res = await api.delete(`/posts/${postId}/comments/${commentId}`);
  return res.data;
};

const undeleteComment = async ({ postId, commentId }) => {
  const res = await api.patch(`/posts/${postId}/comments/${commentId}`, {
    operation: "undelete",
  });
  return res.data;
};

export { getAllComments, getCommentsCount, deleteComment, undeleteComment };
