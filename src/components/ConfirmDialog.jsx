import { Link } from "react-router";
import { Button, AlertDialog, Flex, Link as RadixLink } from "@radix-ui/themes";

const ConfirmDialog = ({
  title,
  description,
  triggerText,
  isTriggerButton = false,
  triggerButtonSize,
  triggerButtonColour = "gray",
  onClick,
}) => {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger>
        {isTriggerButton ? (
          <Button
            variant={"soft"}
            size={triggerButtonSize}
            color={triggerButtonColour}
            radius={"full"}
          >
            {triggerText}
          </Button>
        ) : (
          <RadixLink className="NavLink" asChild>
            <Link>{triggerText}</Link>
          </RadixLink>
        )}
      </AlertDialog.Trigger>
      <AlertDialog.Content className="AlertDialogContent" maxWidth="450px">
        <AlertDialog.Title className="AlertDialogTitle">
          {title}
        </AlertDialog.Title>
        <AlertDialog.Description size="2">
          {description}
        </AlertDialog.Description>

        <Flex gap="3" mt="4" justify="end">
          <AlertDialog.Cancel>
            <Button variant="soft" color="gray" radius={"full"}>
              Cancel
            </Button>
          </AlertDialog.Cancel>
          <AlertDialog.Action>
            <Button
              onClick={onClick}
              variant="solid"
              color="gray"
              radius={"full"}
              highContrast
            >
              {triggerText}
            </Button>
          </AlertDialog.Action>
        </Flex>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
};

export { ConfirmDialog };
