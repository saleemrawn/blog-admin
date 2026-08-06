import { useEffect, useState } from "react";
import { Link, useParams, useOutletContext } from "react-router";
import {
  useGetCategoryById,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
  useUndeleteCategory,
} from "../";
import { ConfirmDialog } from "../../../components";
import {
  Box,
  Button,
  Flex,
  Heading,
  Skeleton,
  Callout,
} from "@radix-ui/themes";
import { Form } from "radix-ui";

const CategoryForm = () => {
  const appName = useOutletContext();
  const params = useParams();
  const categoryId = Number(params.categoryId);

  const {
    getCategoryById,
    category,
    isLoading: isGetCategoryLoading,
    error: getCategoryError,
  } = useGetCategoryById(categoryId);

  const {
    createCategory,
    isLoading: isCreateCategoryLoading,
    error: createCategoryError,
  } = useCreateCategory();

  const {
    updateCategory,
    isLoading: isUpdateCategoryLoading,
    error: updateCategoryError,
  } = useUpdateCategory();

  const {
    deleteCategory,
    isLoading: isDeleteCategoryLoading,
    error: deleteCategoryError,
  } = useDeleteCategory();

  const {
    undeleteCategory,
    isLoading: isUndeleteCategoryLoading,
    error: undeleteCategoryError,
  } = useUndeleteCategory();

  const [name, setName] = useState("");
  const [isEdit, setIsEdit] = useState(false);

  const serverErrors =
    getCategoryError || deleteCategoryError || undeleteCategoryError;

  if (serverErrors) throw serverErrors;

  const formValidationErrors =
    createCategoryError?.data?.errors || updateCategoryError?.data?.errors;

  const hasValidationErrors = Boolean(formValidationErrors);

  useEffect(() => {
    if (categoryId) {
      setIsEdit(true);
      getCategoryById(categoryId);
    }
  }, [categoryId]);

  useEffect(() => {
    if (category) {
      setName(category?.name ?? "");
      setIsEdit(true);
    }
  }, [category]);

  const isLoading =
    isGetCategoryLoading || isCreateCategoryLoading || isUpdateCategoryLoading;

  const handleSubmit = () => {
    if (isEdit) {
      updateCategory({ categoryId, name });
      return;
    }

    createCategory(name);
  };

  const handleDeleteCategory = () => {
    deleteCategory(categoryId);
  };

  const handleUndeleteCategory = () => {
    undeleteCategory(categoryId);
  };

  return (
    <>
      <title>{`${isEdit ? "Edit" : "Create"} Category | ${appName}`}</title>

      <Box height={"100%"} p={"8"} className="PageBox">
        <Heading size={"7"} mb={"4"} className="Heading">
          {isEdit ? "Edit" : "Create"} Category
        </Heading>

        {hasValidationErrors ? (
          <Flex direction={"column"} gap={"3"} mt={"6"} mb={"4"}>
            {formValidationErrors.map((err) => {
              return (
                <Callout.Root color="red" key={err.msg}>
                  <Callout.Text>{err.msg}</Callout.Text>
                </Callout.Root>
              );
            })}
          </Flex>
        ) : null}

        <Skeleton loading={isLoading}>
          <Form.Root
            onSubmit={(event) => {
              event.preventDefault();
              handleSubmit();
            }}
            className="FormRoot"
          >
            <Flex direction={"column"} gap={"6"} mb={"6"}>
              <Form.Field
                className="FormField"
                name="title"
                serverInvalid={hasValidationErrors}
              >
                <Flex direction={"column"} gap={"2"}>
                  <Form.Label className="FormLabel">Name</Form.Label>

                  <Form.Control asChild>
                    <input
                      className="Input"
                      type="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      required
                    />
                  </Form.Control>

                  <Form.Message className="FormMessage" match="valueMissing">
                    Required
                  </Form.Message>
                </Flex>
              </Form.Field>
            </Flex>

            <Flex justify={"between"}>
              <Button
                variant={"soft"}
                color={"gray"}
                size={"3"}
                radius={"full"}
                asChild
              >
                <Link to={"/categories"}>Cancel</Link>
              </Button>

              <Flex gap={"2"}>
                <Form.Submit asChild>
                  <Button size={"3"} radius={"full"}>
                    Save & Publish
                  </Button>
                </Form.Submit>

                {isEdit && category?.deletedAt === null ? (
                  <ConfirmDialog
                    title={"Delete"}
                    description={"Are you sure you want to delete?"}
                    triggerText={"Delete"}
                    isTriggerButton={true}
                    triggerButtonSize={"3"}
                    triggerButtonColour={"crimson"}
                    onClick={handleDeleteCategory}
                  />
                ) : null}

                {isEdit && category?.deletedAt !== null ? (
                  <Button
                    variant={"soft"}
                    color={"crimson"}
                    size={"3"}
                    radius={"full"}
                    onClick={handleUndeleteCategory}
                  >
                    Undelete
                  </Button>
                ) : null}
              </Flex>
            </Flex>
          </Form.Root>
        </Skeleton>
      </Box>
    </>
  );
};

export { CategoryForm };
