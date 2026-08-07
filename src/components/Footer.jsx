import { Flex, Text } from "@radix-ui/themes";

export const Footer = () => {
  const date = new Date();

  return (
    <footer>
      <Flex justify={"center"} p={"6"}>
        <Text>&#169; {date.getFullYear()} The Blog Admin</Text>
      </Flex>
    </footer>
  );
};
