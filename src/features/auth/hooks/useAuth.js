import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuthContext } from "../";
import { getErrorDetails } from "../../../httpErrors";
import * as authService from "../services/authService";
import toast from "react-hot-toast";

const useLogin = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthContext();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async ({ username, password }) => {
    setIsLoading(true);
    setError(null);

    try {
      await authService.login({ username, password });
      const res = await authService.status();
      setAuth(res?.data?.user);
      navigate("/", { replace: true });
      toast.success("Login successful");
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

  const resetError = () => setError(null);

  return { login, isLoading, error, resetError };
};

const useLogout = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthContext();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const logout = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await authService.logout();
      setAuth(null);
      navigate("/login", { replace: true });
      toast.success("Logout successful");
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

  return { logout, isLoading, error };
};

export { useLogin, useLogout };
