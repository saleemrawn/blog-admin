import { CommentCount } from "../../comment";
import { ConfirmDialog } from "../../../components";
import { format } from "date-fns";
import {
  Button,
  Table,
  Badge,
  Text,
  Flex,
  Link,
  HoverCard,
} from "@radix-ui/themes";

const CommentList = ({ comments, onDelete, onUndelete }) => {
  return (
    <Table.Root variant="surface">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeaderCell>ID</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Comment</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Post ID</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Post</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Author ID</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Author</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Date created</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Last updated</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell></Table.ColumnHeaderCell>
        </Table.Row>
      </Table.Header>

      <Table.Body>
        {comments.map((comment) => (
          <Table.Row key={comment.id} align={"center"}>
            <Table.Cell>{comment.id}</Table.Cell>

            <Table.Cell>
              <Flex maxWidth={"18.75rem"}>
                <HoverCard.Root>
                  <HoverCard.Trigger>
                    <Link className="PopoverTriggerLink" asChild>
                      <Text truncate>{comment.content}</Text>
                    </Link>
                  </HoverCard.Trigger>
                  <HoverCard.Content maxWidth="300px">
                    <Text size="2">{comment.content}</Text>
                  </HoverCard.Content>
                </HoverCard.Root>
              </Flex>
            </Table.Cell>

            <Table.Cell>{comment.post.id}</Table.Cell>

            <Table.Cell>
              <Flex maxWidth={"18.75rem"}>
                <Text truncate>{comment.post.title}</Text>
              </Flex>
            </Table.Cell>

            <Table.Cell>{comment.author.id}</Table.Cell>

            <Table.Cell>{comment.author.fullName}</Table.Cell>

            <Table.Cell>
              {format(comment.createdAt, "dd/MM/yyyy - kk:mmaaa")}
            </Table.Cell>

            <Table.Cell>
              {format(comment.updatedAt, "dd/MM/yyyy - kk:mmaaa")}
            </Table.Cell>

            <Table.Cell>
              {comment.deletedAt === null ? (
                <Badge color={"green"} radius={"full"}>
                  Visible
                </Badge>
              ) : (
                <Badge color={"crimson"} radius={"full"}>
                  Deleted
                </Badge>
              )}
            </Table.Cell>

            <Table.Cell justify={"end"} width={"1%"}>
              {comment.deletedAt === null ? (
                <ConfirmDialog
                  title={"Delete"}
                  description={"Are you sure you want to delete the comment?"}
                  triggerText={"Delete"}
                  isTriggerButton={true}
                  triggerButtonSize={"2"}
                  triggerButtonColour={"crimson"}
                  onClick={() =>
                    onDelete({ postId: comment.post.id, commentId: comment.id })
                  }
                />
              ) : (
                <Button
                  onClick={() =>
                    onUndelete({
                      postId: comment.post.id,
                      commentId: comment.id,
                    })
                  }
                  variant={"soft"}
                  color={"gray"}
                  radius={"full"}
                >
                  Undelete
                </Button>
              )}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

export { CommentList };
