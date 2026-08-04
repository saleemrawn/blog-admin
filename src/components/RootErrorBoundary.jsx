import { useRouteError, isRouteErrorResponse } from "react-router";
import { Container, Flex, Heading, Text } from "@radix-ui/themes";

const RootErrorBoundary = () => {
  let error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <>
        <Container align={"center"} mt={"6"}>
          <Flex direction={"column"} align={"center"} gap={"2"}>
            <Heading>
              {error.status} {error.statusText}
            </Heading>
            <Text>{error.data}</Text>
          </Flex>
        </Container>
      </>
    );
  } else if (error instanceof Error) {
    return (
      <Container align={"center"} mt={"6"}>
        <Flex direction={"column"} align={"center"} gap={"2"}>
          <Heading>Error</Heading>
          <Text>{error.message}</Text>
          <Text>The stack trace is:</Text>
          <Text>
            <pre>{error.stack}</pre>
          </Text>
        </Flex>
      </Container>
    );
  } else {
    return (
      <Container align={"center"} mt={"6"}>
        <Flex direction={"column"} align={"center"} gap={"2"}>
          <Heading>Unknown Error</Heading>
        </Flex>
      </Container>
    );
  }
};

export { RootErrorBoundary };
