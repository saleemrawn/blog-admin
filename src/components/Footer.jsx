import { Flex, Text } from "@radix-ui/themes";

const Copyright = () => {
  const date = new Date();
  return <Text>&#169; {date.getFullYear()} The Blog Admin</Text>;
};

export const Footer = () => {
  return (
    <footer>
      <Flex justify={"center"} p={"6"}>
        <Copyright />
      </Flex>
    </footer>
  );
};
