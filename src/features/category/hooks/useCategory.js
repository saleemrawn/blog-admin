import { useEffect, useState } from "react";
import * as categoryService from "../services/categoryService";

const useGetCategories = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const getCategories = async () => {
    setIsLoading(true);

    try {
      const categories = await categoryService.getCategories();
      setCategories(categories.data);
    } catch (err) {
      setError(err.response);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  return { categories, isLoading, error };
};

export { useGetCategories };
