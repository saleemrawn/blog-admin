import { useOutletContext } from "react-router";
import { useGetAllComments } from "../";
import { useDeleteComment, useUndeleteComment } from "../../comment";
import { CommentList } from "../";
import { Box, Container, Heading, Skeleton } from "@radix-ui/themes";

const ManageComments = () => {
  const appName = useOutletContext();

  const {
    comments,
    isLoading: isCommentsLoading,
    error: commentsError,
    refetch: refetchComments,
  } = useGetAllComments();

  const {
    deleteComment,
    isLoading: isDeleteCommentLoading,
    error: deleteCommentError,
  } = useDeleteComment();

  const {
    undeleteComment,
    isLoading: isUndeleteCommentLoading,
    error: undeleteCommentError,
  } = useUndeleteComment();

  const isLoading =
    isCommentsLoading || isDeleteCommentLoading || isUndeleteCommentLoading;

  const handleDeleteComment = async ({ postId, commentId }) => {
    await deleteComment({ postId, commentId });
    refetchComments();
  };

  const handleUndeleteComment = async ({ postId, commentId }) => {
    await undeleteComment({ postId, commentId });
    refetchComments();
  };

  return (
    <>
      <title>{`Comments | ${appName}`}</title>

      <Box height={"100%"} p={"8"} className="PageBox">
        <Heading size={"7"} mb={"4"} className="Heading">
          Manage Comments
        </Heading>

        <Skeleton loading={isLoading}>
          <CommentList
            comments={comments}
            onDelete={handleDeleteComment}
            onUndelete={handleUndeleteComment}
          />
        </Skeleton>
      </Box>
    </>
  );
};

export { ManageComments };
