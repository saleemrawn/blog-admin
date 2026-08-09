import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getErrorDetails } from "../../../httpErrors";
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
      const errDetails = getErrorDetails(err);
      setError(errDetails);
    } finally {
      setIsLoading(false);
    }
  };

  return { getCategoryById, category, isLoading, error };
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
      const errDetails = getErrorDetails(err);
      setError(errDetails);
      toast.error(
        `${errDetails?.message} ${errDetails?.code ? `(${errDetails?.code})` : ""}`,
      );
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
      const errDetails = getErrorDetails(err);
      setError(errDetails);
      toast.error(
        `${errDetails?.message} ${errDetails?.code ? `(${errDetails?.code})` : ""}`,
      );
    } finally {
      setIsLoading(false);
    }
  };

  return { updateCategory, isLoading, error };
};

const useDeleteCategory = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const deleteCategory = async (categoryId) => {
    setIsLoading(true);

    try {
      await categoryService.deleteCategory(categoryId);
      navigate("/categories");
      toast.success("Category deleted successfully");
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

  return { deleteCategory, isLoading, error };
};

const useUndeleteCategory = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const undeleteCategory = async (categoryId) => {
    setIsLoading(true);

    try {
      await categoryService.undeleteCategory(categoryId);
      navigate("/categories");
      toast.success("Category undeleted successfully");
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

  return { undeleteCategory, isLoading, error };
};

export {
  useGetCategories,
  useGetCategoryById,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
  useUndeleteCategory,
};
