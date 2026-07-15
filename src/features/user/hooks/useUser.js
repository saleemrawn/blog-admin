import * as userService from "../services/userService";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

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
      setError(err.response);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return { users, isLoading, error };
};

export { useGetUsers };
