import { Flex, Text } from "@radix-ui/themes";

export const Footer = ({ appName }) => {
  const date = new Date();

  return (
    <footer>
      <Flex justify={"center"} p={"6"}>
        <Text>
          &#169; {date.getFullYear()} {appName}
        </Text>
      </Flex>
    </footer>
  );
};
