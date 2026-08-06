import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import {
  LoginForm,
  AuthProvider,
  useAuthContext,
  ProtectedRoute,
} from "./features/auth";
import { RootErrorBoundary } from "./components/RootErrorBoundary.jsx";
import { Theme } from "@radix-ui/themes";
import { ManagePosts } from "./features/post";
import { ManageComments } from "./features/comment";
import { ManageUsers, UserForm } from "./features/user";
import { CategoryForm, ManageCategories } from "./features/category";
import { PostForm } from "./features/post/components/PostForm.jsx";
import { ErrorBoundary } from "react-error-boundary";
import { ErrorFallback } from "./components/ErrorFallback.jsx";
import App from "./App.jsx";
import "@radix-ui/themes/styles.css";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <App />
      </ProtectedRoute>
    ),
    ErrorBoundary: RootErrorBoundary,
    children: [
      { index: true, element: <ManagePosts /> },
      {
        path: "/posts",
        element: <ManagePosts />,
      },
      { path: "/posts/create", element: <PostForm /> },
      {
        path: "/posts/edit/:postId",
        element: (
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <PostForm />
          </ErrorBoundary>
        ),
      },
      { path: "/users", element: <ManageUsers /> },
      {
        path: "/users/edit/:userId",
        element: (
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <UserForm />
          </ErrorBoundary>
        ),
      },
      { path: "/comments", element: <ManageComments /> },
      { path: "/categories", element: <ManageCategories /> },
      { path: "/categories/create", element: <CategoryForm /> },
      {
        path: "/categories/edit/:categoryId",
        element: (
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <CategoryForm />
          </ErrorBoundary>
        ),
      },
    ],
  },
  {
    path: "/login",
    element: <LoginForm />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <Theme
        panelBackground="solid"
        radius="none"
        scaling="110%"
        hasBackground={false}
      >
        <RouterProvider router={router} />
      </Theme>
    </AuthProvider>
  </StrictMode>,
);
