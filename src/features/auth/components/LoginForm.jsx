import { useState } from "react";
import { Form } from "radix-ui";
import { useAuthContext, useLogin } from "../";
import {
  Text,
  Button,
  Flex,
  Heading,
  Spinner,
  Box,
  Container,
} from "@radix-ui/themes";
import { Link } from "react-router";
import { Toaster } from "react-hot-toast";

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { isLoggedIn } = useAuthContext();
  const { login, isLoading, error, resetError } = useLogin();

  const serverError = error?.data?.message;
  const hasServerError = Boolean(serverError);

  return (
    <>
      <title>Login | The Blog Admin</title>

      <Container size={"1"}>
        <Toaster toastOptions={{ duration: 2000 }} />
        <Heading
          size={{ initial: "7", md: "8" }}
          align={"center"}
          weight={"medium"}
          mt={{ initial: "6", md: "9" }}
          mb={"4"}
        >
          The Blog Admin
        </Heading>

        <Box
          style={{ backgroundColor: "var(--gray-1)", borderRadius: "2.5rem" }}
          p={"6"}
        >
          <Heading as="h2" size={"6"} weight={"medium"} mb={"4"}>
            Login
          </Heading>

          {isLoggedIn ? (
            <Text>
              You are already logged in, and can return to{" "}
              <Link to="/">homepage</Link>.
            </Text>
          ) : (
            <Form.Root
              onSubmit={(event) => {
                event.preventDefault();
                login({ username, password });
              }}
            >
              <Flex direction={"column"} gap={"2"}>
                <Form.Field
                  className="FormField"
                  name="username"
                  serverInvalid={hasServerError}
                >
                  <Flex direction={"column"} mb={"2"} gap={"1"}>
                    <Form.Label className="FormLabel">Username</Form.Label>
                    <Form.Control asChild>
                      <input
                        type="text"
                        name="username"
                        id="username"
                        className="Input"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => {
                          resetError();
                          setUsername(e.target.value);
                        }}
                        disabled={isLoading}
                        required
                      />
                    </Form.Control>

                    <Form.Message className="FormMessage" match="valueMissing">
                      <Text color={"red"} weight={"bold"} size={"2"}>
                        Username is required
                      </Text>
                    </Form.Message>
                  </Flex>
                </Form.Field>

                <Form.Field
                  className="FormField"
                  name="password"
                  serverInvalid={hasServerError}
                >
                  <Flex direction={"column"} mb={"4"} gap={"1"}>
                    <Form.Label className="FormLabel">Password</Form.Label>
                    <Form.Control asChild>
                      <input
                        type="password"
                        name="password"
                        id="password"
                        className="Input"
                        placeholder="Password"
                        onChange={(e) => {
                          resetError();
                          setPassword(e.target.value);
                        }}
                        disabled={isLoading}
                        required
                      />
                    </Form.Control>

                    <Form.Message className="FormMessage" match="valueMissing">
                      <Text color={"red"} weight={"bold"} size={"2"}>
                        Password is required
                      </Text>
                    </Form.Message>

                    {serverError && (
                      <Form.Message
                        className="FormMessage"
                        match="badInput"
                        forceMatch={hasServerError}
                      >
                        <Text color={"red"} weight={"bold"} size={"2"}>
                          {serverError}
                        </Text>
                      </Form.Message>
                    )}
                  </Flex>
                </Form.Field>
              </Flex>

              <Form.Submit asChild>
                <Button
                  size={{ md: "3" }}
                  color="gray"
                  radius={"full"}
                  highContrast
                >
                  {isLoading ? <Spinner /> : "Login"}
                </Button>
              </Form.Submit>
            </Form.Root>
          )}
        </Box>
      </Container>
    </>
  );
};

export { LoginForm };
