import { useEffect } from "react";
import { useNavigate, Link } from "react-router";
import { useAuthContext } from "../../auth";
import { useGetUsers, UserList } from "../";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Skeleton,
} from "@radix-ui/themes";

const ManageUsers = () => {
  const { isLoggedIn, isLoading } = useAuthContext();
  const { users, isLoading: isUsersLoading, error: usersError } = useGetUsers();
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
            Manage Users
          </Heading>

          <Button color={"gray"} radius={"full"} highContrast asChild>
            <Link to={"/users/create"}>Create User</Link>
          </Button>
        </Flex>

        <Skeleton loading={isUsersLoading}>
          <UserList users={users} />
        </Skeleton>
      </Box>
    </>
  );
};

export { ManageUsers };
