import * as commentService from "../services/commentService";
import { useEffect, useState } from "react";
import { getErrorDetails } from "../../../httpErrors";
import toast from "react-hot-toast";

const useGetAllComments = () => {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchComments = async () => {
    setIsLoading(true);

    try {
      const comments = await commentService.getAllComments();
      setComments(comments.data);
    } catch (err) {
      const errDetails = getErrorDetails(err);
      setError(errDetails);
      toast.error(
        `${errDetails?.message} ${errDetails?.code ? `(${errDetails?.code})` : ""}`,
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  return { comments, isLoading, error, refetch: fetchComments };
};

const useGetCommentsCount = (postId) => {
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCommentsCount = async () => {
    setIsLoading(true);

    try {
      const count = await commentService.getCommentsCount(postId);
      setCount(count.data);
    } catch (err) {
      const errDetails = getErrorDetails(err);
      setError(errDetails);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCommentsCount();
  }, []);

  return { count, isLoading, error, refetch: fetchCommentsCount };
};

const useDeleteComment = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const deleteComment = async ({ postId, commentId }) => {
    setIsLoading(true);
    setError(null);

    try {
      await commentService.deleteComment({ postId, commentId });
      toast.success("Comment deleted successfully");
    } catch (err) {
      const errDetails = getErrorDetails(err);
      setError(errDetails);
      toast.error(
        `${errDetails?.message} ${errDetails?.code ? `(${errDetails?.code})` : ""}`,
      );
    } finally {
      setIsLoading(false);
    }
  };

  return { deleteComment, isLoading, error };
};

const useUndeleteComment = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const undeleteComment = async ({ postId, commentId }) => {
    setIsLoading(true);
    setError(null);

    try {
      await commentService.undeleteComment({ postId, commentId });
      toast.success("Comment undeleted successfully");
    } catch (err) {
      const errDetails = getErrorDetails(err);
      setError(errDetails);
      toast.error(
        `${errDetails?.message} ${errDetails?.code ? `(${errDetails?.code})` : ""}`,
      );
    } finally {
      setIsLoading(false);
    }
  };

  return { undeleteComment, isLoading, error };
};

export {
  useGetAllComments,
  useGetCommentsCount,
  useDeleteComment,
  useUndeleteComment,
};
