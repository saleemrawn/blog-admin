import { Link } from "react-router";
import { format } from "date-fns";
import { Button, Table, Badge } from "@radix-ui/themes";

const CategoryList = ({ categories }) => {
  return (
    <Table.Root variant="surface">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeaderCell>ID</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Name</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Date created</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Last updated at</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell></Table.ColumnHeaderCell>
        </Table.Row>
      </Table.Header>

      <Table.Body>
        {categories.map((category) => (
          <Table.Row key={category.id} align={"center"}>
            <Table.RowHeaderCell>{category.id}</Table.RowHeaderCell>

            <Table.RowHeaderCell>{category.name}</Table.RowHeaderCell>

            <Table.Cell>
              {category.deletedAt === null ? (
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
              {format(category.createdAt, "ee/MM/yyyy - HH:ssaaa")}
            </Table.RowHeaderCell>

            <Table.RowHeaderCell>
              {format(category.updatedAt, "ee/MM/yyyy - HH:ssaaa")}
            </Table.RowHeaderCell>

            <Table.Cell justify={"end"} width={"1%"}>
              <Button variant={"soft"} color={"gray"} radius={"full"} asChild>
                <Link to={`/categories/edit/${category.id}`}>Edit</Link>
              </Button>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

export { CategoryList };
