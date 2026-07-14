import { useEffect } from "react";
import { useNavigate, Link } from "react-router";
import { useAuthContext } from "../../auth";
import { useGetPosts } from "../";
import { PostList } from "./PostList";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Skeleton,
} from "@radix-ui/themes";

const ManagePosts = () => {
  const { isLoggedIn, isLoading } = useAuthContext();
  const { posts, isLoading: isPostsLoading, error } = useGetPosts();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn && !isLoading) {
      navigate("/login", { replace: true });
    }
  }, [isLoggedIn, isLoading]);

  return (
    <>
      <Box height={"100vh"} p={"8"} className="PageBox">
        <Flex justify={"between"}>
          <Heading size={"7"} mb={"4"} className="Heading">
            Manage Posts
          </Heading>

          <Button color={"gray"} radius={"full"} highContrast asChild>
            <Link to={"/posts/create"}>Create Post</Link>
          </Button>
        </Flex>

        <Skeleton loading={isPostsLoading}>
          <PostList posts={posts} />
        </Skeleton>
      </Box>
    </>
  );
};

export { ManagePosts };
