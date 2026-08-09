import * as userService from "../services/userService";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getErrorDetails } from "../../../httpErrors";
import toast from "react-hot-toast";

const useGetUsers = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const getUsers = async () => {
    setIsLoading(true);

    try {
      const users = await userService.getUsers();
      setUsers(users.data);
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
    getUsers();
  }, []);

  return { users, isLoading, error };
};

const useGetUser = (userId) => {
  const [user, setUser] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const getUser = async () => {
    setIsLoading(true);

    try {
      const user = await userService.getUserById(userId);
      setUser(user.data);
    } catch (err) {
      const errDetails = getErrorDetails(err);
      setError(errDetails);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return { user, isLoading, error };
};

const useUpdateUser = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const updateUser = async ({ userId, firstName, lastName, role }) => {
    setIsLoading(true);

    try {
      await userService.updateUser({
        userId,
        firstName,
        lastName,
        role,
      });
      navigate("/users");
      toast.success("User updated successfully");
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

  return { updateUser, isLoading, error };
};

const useDeleteUser = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const deleteUser = async (userId) => {
    setIsLoading(true);

    try {
      await userService.deleteUser(userId);
      navigate("/users");
      toast.success("User deleted successfully");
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

  return { deleteUser, isLoading, error };
};

const useUndeleteUser = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const undeleteUser = async (userId) => {
    setIsLoading(true);

    try {
      await userService.undeleteUser(userId);
      navigate("/users");
      toast.success("User undeleted successfully");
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

  return { undeleteUser, isLoading, error };
};

export {
  useGetUsers,
  useGetUser,
  useUpdateUser,
  useDeleteUser,
  useUndeleteUser,
};
