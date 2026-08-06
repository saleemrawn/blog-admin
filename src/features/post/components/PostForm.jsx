import { useEffect, useRef, useState } from "react";
import { Link, useParams, useOutletContext } from "react-router";
import { useAuthContext } from "../../auth";
import {
  useGetPostById,
  useCreatePost,
  useUpdatePost,
  useDeletePost,
  useUndeletePost,
} from "../";
import { useGetCategories } from "../../category";
import { ConfirmDialog } from "../../../components";
import { Editor } from "@tinymce/tinymce-react";
import {
  Text,
  Box,
  Button,
  Flex,
  Heading,
  Skeleton,
  CheckboxCards,
  Callout,
} from "@radix-ui/themes";
import { Form } from "radix-ui";

const PostForm = () => {
  const appName = useOutletContext();
  const { user } = useAuthContext();

  const {
    getPostById,
    post,
    isLoading: isGetPostLoading,
    error: getPostError,
  } = useGetPostById();

  const {
    createPost,
    isLoading: isCreatePostLoading,
    error: createPostError,
  } = useCreatePost();

  const {
    updatePost,
    isLoading: isUpdatePostLoading,
    error: updatePostError,
  } = useUpdatePost();

  const {
    deletePost,
    isLoading: isDeletePostLoading,
    error: deletePostError,
  } = useDeletePost();

  const {
    undeletePost,
    isLoading: isUndeletePostLoading,
    error: undeletePostError,
  } = useUndeletePost();

  const {
    categories,
    isLoading: isGetCategoriesLoading,
    error: getCategoriesError,
  } = useGetCategories();

  const params = useParams();
  const postId = Number(params.postId);

  const serverErrors =
    getPostError || deletePostError || undeletePostError || getCategoriesError;

  if (serverErrors) throw serverErrors;

  const formValidationErrors =
    createPostError?.data?.errors || updatePostError?.data?.errors;

  const hasValidationErrors = Boolean(formValidationErrors);

  const isLoading =
    isGetPostLoading ||
    isUpdatePostLoading ||
    isGetCategoriesLoading ||
    isDeletePostLoading;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const editorRef = useRef(null);

  useEffect(() => {
    if (postId) {
      setIsEdit(true);
      getPostById(postId);
    }
  }, [postId]);

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setContent(post.content);
      setSelectedCategories(post.categories.map((category) => category.id));
    }
  }, [post]);

  const handleSubmit = () => {
    if (isEdit) {
      updatePost({
        postId,
        title,
        content: editorRef.current?.getContent(),
        categories: selectedCategories,
      });
      return;
    }

    createPost({
      authorId: Number(user.id),
      title,
      content: editorRef.current?.getContent(),
      categories: selectedCategories,
    });
  };

  const handleDelete = () => {
    deletePost(postId);
  };

  const handleUndelete = () => {
    undeletePost(postId);
  };

  return (
    <>
      <title>{`${isEdit ? "Edit" : "Create"} Post | ${appName}`}</title>

      <Box height={"100%"} p={"8"} className="PageBox">
        <Skeleton loading={isLoading}>
          <Heading size={"7"} mb={"4"} className="Heading">
            {post ? "Edit" : "Create"} Post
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

          <Form.Root
            onSubmit={(event) => {
              event.preventDefault();
              handleSubmit();
            }}
            className="FormRoot"
          >
            <Flex direction={"column"} gap={"6"} mb={"6"}>
              <Form.Field
                className="FormField"
                name="title"
                serverInvalid={hasValidationErrors}
              >
                <Flex direction={"column"} gap={"2"}>
                  <Form.Label className="FormLabel">Title</Form.Label>
                  <Form.Message className="FormMessage" match="valueMissing">
                    Please enter a title
                  </Form.Message>

                  <Form.Control asChild>
                    <input
                      className="Input"
                      type="title"
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      required
                    />
                  </Form.Control>
                </Flex>
              </Form.Field>

              <Form.Field
                className="FormField"
                name="content"
                serverInvalid={hasValidationErrors}
              >
                <Flex direction={"column"} gap={"2"}>
                  <Form.Label className="FormLabel">Content</Form.Label>
                  <Form.Message className="FormMessage" match="valueMissing">
                    Please enter blog content
                  </Form.Message>

                  <Editor
                    tinymceScriptSrc="/tinymce/tinymce.min.js"
                    licenseKey="gpl"
                    onInit={(evt, editor) => {
                      editorRef.current = editor;
                      editor.setContent(content);
                    }}
                    init={{
                      plugins:
                        "anchor autolink charmap codesample emoticons link lists searchreplace table visualblocks wordcount",
                      toolbar:
                        "undo redo | blocks fontsize | bold italic underline strikethrough | link table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat",
                    }}
                    initialValue={content}
                    required
                  />
                </Flex>
              </Form.Field>

              <Flex direction={"column"} gap={"6"} mb={"6"}>
                <Form.Field className="FormField" name="category">
                  <Flex direction={"column"} gap={"2"}>
                    <Form.Label className="FormLabel">Categories</Form.Label>
                    <Form.Message className="FormMessage" match="valueMissing">
                      Please select a category
                    </Form.Message>

                    <CheckboxCards.Root
                      columns={{ initial: "1", sm: "5" }}
                      value={selectedCategories}
                      onValueChange={setSelectedCategories}
                    >
                      {categories.map((category) => {
                        if (category?.deletedAt === null) {
                          return (
                            <CheckboxCards.Item
                              key={category.id}
                              value={category.id}
                            >
                              <Text>{category.name}</Text>
                            </CheckboxCards.Item>
                          );
                        }
                      })}
                    </CheckboxCards.Root>
                  </Flex>
                </Form.Field>
              </Flex>
            </Flex>

            <Flex justify={"between"}>
              <Button
                variant={"soft"}
                color={"gray"}
                size={"3"}
                radius={"full"}
                asChild
              >
                <Link to={"/posts"}>Cancel</Link>
              </Button>

              <Flex gap={"2"}>
                <Form.Submit asChild>
                  <Button size={"3"} radius={"full"}>
                    Save & Publish
                  </Button>
                </Form.Submit>

                {isEdit && post?.deletedAt === null ? (
                  <ConfirmDialog
                    title={"Delete"}
                    description={"Are you sure you want to delete the post?"}
                    triggerText={"Delete"}
                    isTriggerButton={true}
                    triggerButtonSize={"3"}
                    triggerButtonColour={"crimson"}
                    onClick={handleDelete}
                  />
                ) : null}

                {isEdit && post?.deletedAt !== null ? (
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
                ) : null}
              </Flex>
            </Flex>
          </Form.Root>
        </Skeleton>
      </Box>
    </>
  );
};

export { PostForm };
