import { Link } from "react-router";
import { CommentCount } from "../../comment";
import { format } from "date-fns";
import { Button, Table, Badge, Flex } from "@radix-ui/themes";

const PostList = ({ posts }) => {
  return (
    <Table.Root variant="surface">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeaderCell>Title</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Categories</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Date created</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Last updated at</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Comments</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell></Table.ColumnHeaderCell>
        </Table.Row>
      </Table.Header>

      <Table.Body>
        {posts.map((post) => (
          <Table.Row key={post.id} align={"center"}>
            <Table.RowHeaderCell>{post.title}</Table.RowHeaderCell>

            <Table.Cell>
              {post.deletedAt === null ? (
                <Badge color={"green"} radius={"full"}>
                  Published
                </Badge>
              ) : (
                <Badge color={"crimson"} radius={"full"}>
                  Deleted
                </Badge>
              )}
            </Table.Cell>

            <Table.Cell>
              <Flex direction={"column"} gap={"1"} width={"fit-content"}>
                {post.categories.map((category) => (
                  <Badge key={category.id} color={"gray"} radius={"full"}>
                    {category?.name}
                  </Badge>
                ))}
              </Flex>
            </Table.Cell>

            <Table.RowHeaderCell>
              {format(post.createdAt, "dd/MM/yyyy - kk:mmaaa")}
            </Table.RowHeaderCell>

            <Table.RowHeaderCell>
              {format(post.updatedAt, "dd/MM/yyyy - kk:mmaaa")}
            </Table.RowHeaderCell>

            <Table.Cell>
              <CommentCount postId={post.id} />
            </Table.Cell>

            <Table.Cell justify={"end"} width={"1%"}>
              <Button variant={"soft"} color={"gray"} radius={"full"} asChild>
                <Link to={`/posts/edit/${post.id}`}>Edit</Link>
              </Button>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

export { PostList };
