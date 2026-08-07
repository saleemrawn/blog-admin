import { Link } from "react-router";
import {
  Button,
  Flex,
  Spinner,
  Text,
  Container,
  Box,
  Strong,
  Link as RadixLink,
} from "@radix-ui/themes";
import { Separator } from "radix-ui";
import { useAuthContext, useLogout } from "../features/auth/";
import { ConfirmDialog } from "./";

const Sidebar = ({ appName }) => {
  const { logout } = useLogout();

  return (
    <>
      <Flex direction={"column"} gap={"4"} px={"6"}>
        <RadixLink size={"6"} className="NavLink" asChild>
          <Link to={"/"}>{appName}</Link>
        </RadixLink>

        <nav>
          <Flex direction={"column"} gap={"2"}>
            <RadixLink className="NavLink" asChild>
              <Link to={"/posts"}>Posts</Link>
            </RadixLink>
            <RadixLink className="NavLink" asChild>
              <Link to={"/users"}>Users</Link>
            </RadixLink>
            <RadixLink className="NavLink" asChild>
              <Link to={"/comments"}>Comments</Link>
            </RadixLink>
            <RadixLink className="NavLink" asChild>
              <Link to={"/categories"}>Categories</Link>
            </RadixLink>
          </Flex>
        </nav>

        <Separator.Root className="SeparatorRoot" />

        <ConfirmDialog
          title={"Logout"}
          description={"Are you sure you want to logout?"}
          triggerText={"Logout"}
          triggerButtonSize={"3"}
          onClick={logout}
        />
      </Flex>
    </>
  );
};

export { Sidebar };
