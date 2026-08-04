import { Container, Flex, Heading, Text } from "@radix-ui/themes";

const ErrorFallback = ({ error }) => {
  return (
    <>
      <Container align={"center"} mt={"6"}>
        <Flex direction={"column"} align={"center"} gap={"2"}>
          <Heading>
            {error?.status} - {error?.data?.message}
          </Heading>
        </Flex>
      </Container>
    </>
  );
};

export { ErrorFallback };
