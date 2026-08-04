import { useEffect } from "react";
import { useNavigate, Link } from "react-router";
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
  const { users, isLoading: isUsersLoading, error: usersError } = useGetUsers();

  return (
    <>
      <Box height={"100%"} p={"8"} className="PageBox">
        <Heading size={"7"} mb={"4"} className="Heading">
          Manage Users
        </Heading>

        <Skeleton loading={isUsersLoading}>
          <UserList users={users} />
        </Skeleton>
      </Box>
    </>
  );
};

export { ManageUsers };
