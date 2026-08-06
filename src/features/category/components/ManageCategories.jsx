import { Link, useOutletContext } from "react-router";
import { CategoryList } from "./CategoryList";
import { useGetCategories } from "../";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Skeleton,
} from "@radix-ui/themes";

const ManageCategories = () => {
  const appName = useOutletContext();
  const { categories, isLoading, error } = useGetCategories();

  return (
    <>
      <title>{`Categories | ${appName}`}</title>

      <Box height={"100%"} p={"8"} className="PageBox">
        <Flex justify={"between"}>
          <Heading size={"7"} mb={"4"} className="Heading">
            Manage Categories
          </Heading>

          <Button color={"gray"} radius={"full"} highContrast asChild>
            <Link to={"/categories/create"}>Create Category</Link>
          </Button>
        </Flex>

        <Skeleton loading={isLoading}>
          <CategoryList categories={categories} />
        </Skeleton>
      </Box>
    </>
  );
};

export { ManageCategories };
