import { useGetCommentsCount } from "../";
import { Text, Em, Spinner, Box, Skeleton } from "@radix-ui/themes";

export const CommentCount = ({ postId }) => {
  const { count, isLoading, error } = useGetCommentsCount(postId);

  return (
    <Skeleton loading={isLoading}>
      <Box minWidth={"110px"}>
        <Text>
          {count} {count === 1 ? "comment" : "comments"}
        </Text>
      </Box>
    </Skeleton>
  );
};
