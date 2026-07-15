import { Link } from "react-router";
import { CommentCount } from "../../comment";
import { format } from "date-fns";
import { Button, Table, Badge } from "@radix-ui/themes";

const UserList = ({ users }) => {
  return (
    <Table.Root variant="surface">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeaderCell>Name</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Type</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Date created</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Last updated at</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell></Table.ColumnHeaderCell>
        </Table.Row>
      </Table.Header>

      <Table.Body>
        {users.map((user) => (
          <Table.Row key={user.id} align={"center"}>
            <Table.RowHeaderCell>{user.fullName}</Table.RowHeaderCell>

            <Table.RowHeaderCell>{user.role}</Table.RowHeaderCell>

            <Table.Cell>
              {user.deletedAt === null ? (
                <Badge color={"green"} radius={"full"}>
                  Active
                </Badge>
              ) : (
                <Badge color={"crimson"} radius={"full"}>
                  Deleted
                </Badge>
              )}
            </Table.Cell>

            <Table.RowHeaderCell>
              {format(user.createdAt, "ee/MM/yyyy - HH:ssaaa")}
            </Table.RowHeaderCell>

            <Table.RowHeaderCell>
              {format(user.updatedAt, "ee/MM/yyyy - HH:ssaaa")}
            </Table.RowHeaderCell>

            <Table.Cell justify={"end"} width={"1%"}>
              <Button variant={"soft"} color={"gray"} radius={"full"} asChild>
                <Link to={`/users/edit/${user.id}`}>Edit</Link>
              </Button>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

export { UserList };
