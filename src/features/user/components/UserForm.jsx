import { useEffect, useState } from "react";
import { Link, useParams, useOutletContext } from "react-router";
import { useGetUser, useUpdateUser, useDeleteUser, useUndeleteUser } from "../";
import { ConfirmDialog } from "../../../components";
import {
  Box,
  Button,
  Flex,
  Heading,
  Skeleton,
  RadioGroup,
  Badge,
  Callout,
} from "@radix-ui/themes";
import { Form } from "radix-ui";

const UserForm = () => {
  const appName = useOutletContext();
  const params = useParams();

  const {
    user,
    isLoading: isGetUserLoading,
    error: getUserError,
  } = useGetUser(Number(params.userId));

  const {
    updateUser,
    isLoading: isUpdateUserLoading,
    error: updateUserError,
  } = useUpdateUser();

  const {
    deleteUser,
    isLoading: isDeleteUserLoading,
    error: deleteUserError,
  } = useDeleteUser();

  const {
    undeleteUser,
    isLoading: isUndeleteUserLoading,
    error: undeleteUserError,
  } = useUndeleteUser();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [role, setRole] = useState("");

  const serverErrors = getUserError || deleteUserError || undeleteUserError;
  if (serverErrors) throw serverErrors;

  const formValidationErrors = updateUserError?.data?.errors;
  const hasValidationErrors = Boolean(formValidationErrors);

  useEffect(() => {
    setFirstName(user?.firstName ?? "");
    setLastName(user?.lastName ?? "");
    setRole(user?.role ?? "");
  }, [user]);

  const handleSubmit = () => {
    updateUser({ userId: user?.id, firstName, lastName, role });
  };

  const handleDelete = () => {
    deleteUser(Number(params.userId));
  };

  const handleUndelete = () => {
    undeleteUser(Number(params.userId));
  };

  return (
    <>
      <title>{`Edit User | ${appName}`}</title>

      <Box height={"100%"} p={"8"} className="PageBox">
        <Heading size={"7"} mb={"4"} className="Heading">
          Edit User
        </Heading>

        {hasValidationErrors ? (
          <Flex direction={"column"} gap={"3"} mt={"6"} mb={"4"}>
            {formValidationErrors.map((err) => {
              return (
                <Callout.Root color="red" key={err.msg}>
                  <Callout.Text>{err.msg}</Callout.Text>
                </Callout.Root>
              );
            })}
          </Flex>
        ) : null}

        <Skeleton loading={isGetUserLoading}>
          <Form.Root
            onSubmit={(event) => {
              event.preventDefault();
              handleSubmit();
            }}
            className="FormRoot"
          >
            <Flex direction={"column"} gap={"6"} mb={"6"}>
              <Form.Field className="FormField" name="username">
                <Flex direction={"column"} gap={"2"}>
                  <Form.Label className="FormLabel">Username</Form.Label>

                  <Form.Control asChild>
                    <input
                      className="Input"
                      type="username"
                      value={user?.username}
                      disabled
                      required
                    />
                  </Form.Control>
                </Flex>
              </Form.Field>

              <Form.Field
                className="FormField"
                name="firstName"
                serverInvalid={hasValidationErrors}
              >
                <Flex direction={"column"} gap={"2"}>
                  <Form.Label className="FormLabel">First Name</Form.Label>

                  <Form.Control asChild>
                    <input
                      className="Input"
                      name="firstName"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </Form.Control>

                  <Form.Message className="FormMessage" match="valueMissing">
                    Required
                  </Form.Message>
                </Flex>
              </Form.Field>

              <Form.Field
                className="FormField"
                name="lastName"
                serverInvalid={hasValidationErrors}
              >
                <Flex direction={"column"} gap={"2"}>
                  <Form.Label className="FormLabel">Last Name</Form.Label>

                  <Form.Control asChild>
                    <input
                      className="Input"
                      type="lastName"
                      value={lastName}
                      onChange={(event) => setLastName(event.target.value)}
                      required
                    />
                  </Form.Control>

                  <Form.Message className="FormMessage" match="valueMissing">
                    Required
                  </Form.Message>
                </Flex>
              </Form.Field>

              <Form.Field className="FormField" name="role">
                <Flex direction={"column"} gap={"2"}>
                  <Form.Label className="FormLabel">Role</Form.Label>

                  <RadioGroup.Root
                    name="role"
                    value={role}
                    onValueChange={setRole}
                  >
                    <RadioGroup.Item value="USER">User</RadioGroup.Item>
                    <RadioGroup.Item value="AUTHOR">Author</RadioGroup.Item>
                  </RadioGroup.Root>
                </Flex>
              </Form.Field>

              <Form.Field className="FormField" name="role">
                <Flex direction={"column"} gap={"2"}>
                  <Form.Label className="FormLabel">Status</Form.Label>
                  <Box justifySelf={"start"}>
                    {user.deletedAt === null ? (
                      <Badge color={"green"} radius={"full"}>
                        Active
                      </Badge>
                    ) : (
                      <Badge color={"crimson"} radius={"full"}>
                        Deleted
                      </Badge>
                    )}
                  </Box>
                </Flex>
              </Form.Field>
            </Flex>

            <Flex justify={"between"}>
              <Button
                type={"button"}
                variant={"soft"}
                color={"gray"}
                size={"3"}
                radius={"full"}
                asChild
              >
                <Link to={"/users"}>Cancel</Link>
              </Button>

              <Flex gap={"2"}>
                <Form.Submit asChild>
                  <Button size={"3"} radius={"full"}>
                    Save
                  </Button>
                </Form.Submit>
                {user.deletedAt === null ? (
                  <ConfirmDialog
                    title={"Delete"}
                    description={"Are you sure you want to delete?"}
                    triggerText={"Delete"}
                    isTriggerButton={true}
                    triggerButtonSize={"3"}
                    triggerButtonColour={"crimson"}
                    onClick={handleDelete}
                  />
                ) : (
                  <Button
                    type={"button"}
                    variant={"soft"}
                    color={"gray"}
                    size={"3"}
                    radius={"full"}
                    onClick={handleUndelete}
                  >
                    Undelete
                  </Button>
                )}
              </Flex>
            </Flex>
          </Form.Root>
        </Skeleton>
      </Box>
    </>
  );
};

export { UserForm };
