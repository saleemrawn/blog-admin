import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import * as categoryService from "../services/categoryService";
import toast from "react-hot-toast";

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

const useGetCategoryById = (categoryId) => {
  const [category, setCategory] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const getCategoryById = async (categoryId) => {
    setIsLoading(true);

    try {
      const category = await categoryService.getCategoryById(categoryId);
      setCategory(category.data);
    } catch (err) {
      setError(err.response);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getCategoryById(categoryId);
  }, []);

  return { category, isLoading, error };
};

const useCreateCategory = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const createCategory = async (name) => {
    setIsLoading(true);

    try {
      await categoryService.createCategory(name);
      navigate("/categories");
      toast.success("Category created successfully");
    } catch (err) {
      setError(err.response);
    } finally {
      setIsLoading(false);
    }
  };

  return { createCategory, isLoading, error };
};

const useUpdateCategory = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const updateCategory = async ({ categoryId, name }) => {
    setIsLoading(true);

    try {
      await categoryService.updateCategory({ categoryId, name });
      navigate("/categories");
      toast.success("Category updated successfully");
    } catch (err) {
      setError(err.response);
    } finally {
      setIsLoading(false);
    }
  };

  return { updateCategory, isLoading, error };
};

export {
  useGetCategories,
  useGetCategoryById,
  useCreateCategory,
  useUpdateCategory,
};
