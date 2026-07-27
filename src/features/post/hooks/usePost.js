import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import * as postService from "../services/postService";

const useGetPosts = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const getPosts = async () => {
    setIsLoading(true);

    try {
      const posts = await postService.getPosts();
      setPosts(posts.data);
    } catch (err) {
      setError(err.response);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  return { posts, isLoading, error };
};

const useGetPostById = (postId) => {
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const getPostById = async () => {
    setIsLoading(true);

    try {
      const post = await postService.getPostById(postId);
      setPost(post.data);
    } catch (err) {
      setError(err.response);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getPostById();
  }, [postId]);

  return { post, isLoading, error };
};

const useCreatePost = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const createPost = async ({ authorId, title, content, categories }) => {
    setIsLoading(true);
    try {
      await postService.createPost({
        authorId,
        title,
        content,
        categories,
      });

      navigate("/posts");
      toast.success("Post created Successful");
    } catch (err) {
      setError(err.response);
    } finally {
      setIsLoading(false);
    }
  };

  return { createPost, isLoading, error };
};

const useUpdatePost = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const updatePost = async ({ postId, title, content, categories }) => {
    setIsLoading(true);
    try {
      await postService.updatePost({
        postId,
        title,
        content,
        categories,
      });

      navigate("/posts");
      toast.success("Post updated successfully");
    } catch (err) {
      setError(err.response);
    } finally {
      setIsLoading(false);
    }
  };

  return { updatePost, isLoading, error };
};

const useDeletePost = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const deletePost = async (postId) => {
    setIsLoading(true);
    try {
      await postService.deletePost(postId);

      navigate("/posts");
      toast.success("Post deleted successfully");
    } catch (err) {
      setError(err.response);
    } finally {
      setIsLoading(false);
    }
  };

  return { deletePost, isLoading, error };
};

const useUndeletePost = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const undeletePost = async (postId) => {
    setIsLoading(true);
    try {
      await postService.undeletePost(postId);

      navigate("/posts");
      toast.success("Post undeleted successfully");
    } catch (err) {
      setError(err.response);
    } finally {
      setIsLoading(false);
    }
  };

  return { undeletePost, isLoading, error };
};

export {
  useGetPosts,
  useGetPostById,
  useCreatePost,
  useUpdatePost,
  useDeletePost,
  useUndeletePost,
};
